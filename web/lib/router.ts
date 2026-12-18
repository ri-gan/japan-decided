import "server-only";
import { ROUTER_TIMEOUT_MS } from "./constants";
import { catalogById } from "./catalog";
import type { RouterOutput } from "./types";

// Same system prompt as training data generation (design doc 10.2).
// The Adaption-trained model was trained WITHOUT a system prompt, so it is optional (ROUTER_SYSTEM_PROMPT=off).
const SYSTEM_PROMPT = `You route short messages from foreign tourists in Japan to ONE catalog item.
Return one JSON object with: category, item_id, urgency, constraints, say.
Today's rules (2026):
- Since 1 Nov 2026, tax-free shopping is a refund: pay tax in the store,
  get it back after a customs check at the airport when leaving Japan.
- The departure tax is 3,000 yen since 1 Jul 2026.
Never invent places, prices, phone numbers or rule details.
Never diagnose or decide evacuation. If life may be at risk, urgency=emergency.
If unsure between two urgency levels, choose the higher one.`;

const URGENCY = new Set(["low", "medium", "high", "emergency"]);
const CONSTRAINTS = new Set(["stroller", "wheelchair", "open_now", "cash_only", "no_japanese", "child"]);

export function buildPrompt(message: string, localTime: string) {
  return `local_time: ${localTime}\nmessage: ${message}`;
}

// Validation layer (design doc 9.1 ③): JSON parses, item_id exists in the catalog, enums are valid,
// say has no digits and at most 15 words. Anything else is rejected rather than shown.
export function validate(raw: string): RouterOutput | null {
  const m = raw.match(/\{[\s\S]*\}/);
  if (!m) return null;
  let o: Record<string, unknown>;
  try {
    o = JSON.parse(m[0]);
  } catch {
    return null;
  }
  // "none" = not a request for help (metaphor, chit-chat). Valid, but there is no card for it.
  if (o.item_id === "none") return { category: "none", item_id: "none", urgency: "low", constraints: [], say: "" };
  const item = typeof o.item_id === "string" ? catalogById.get(o.item_id) : undefined;
  if (!item) return null;
  const urgency = URGENCY.has(o.urgency as string) ? (o.urgency as RouterOutput["urgency"]) : "high";
  const constraints = Array.isArray(o.constraints)
    ? (o.constraints as unknown[]).filter((c): c is string => typeof c === "string" && CONSTRAINTS.has(c))
    : [];
  let say = typeof o.say === "string" ? o.say.trim() : "";
  if (/\d/.test(say) || say.split(/\s+/).length > 15) say = "";
  return { category: item.category, item_id: item.id, urgency, constraints, say };
}

// Calls any OpenAI-compatible chat endpoint (a local server running the downloaded weights,
// or a hosted model for the live demo). Configure in .env.local:
//   ROUTER_BASE_URL=http://127.0.0.1:11434/v1   ROUTER_MODEL=...   ROUTER_API_KEY=...
//   ROUTER_SYSTEM_PROMPT=on|off
export async function route(message: string, localTime: string): Promise<{ result: RouterOutput | null; error: string | null }> {
  const base = process.env.ROUTER_BASE_URL;
  const model = process.env.ROUTER_MODEL;
  if (!base || !model) return { result: null, error: "router_not_configured" };

  const messages = [
    ...(process.env.ROUTER_SYSTEM_PROMPT === "off" ? [] : [{ role: "system", content: SYSTEM_PROMPT }]),
    { role: "user", content: buildPrompt(message, localTime) },
  ];
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ROUTER_TIMEOUT_MS);
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.ROUTER_API_KEY ? { Authorization: `Bearer ${process.env.ROUTER_API_KEY}` } : {}),
      },
      body: JSON.stringify({ model, messages, temperature: 0, max_tokens: 120 }),
      signal: ctrl.signal,
    });
    if (!res.ok) return { result: null, error: `router_http_${res.status}` };
    const data = await res.json();
    const text: string = data?.choices?.[0]?.message?.content ?? "";
    const result = validate(text);
    return { result, error: result ? null : "invalid_output" };
  } catch (e) {
    return { result: null, error: (e as Error).name === "AbortError" ? "timeout" : "router_error" };
  } finally {
    clearTimeout(timer);
  }
}
