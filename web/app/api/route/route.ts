import { detectEmergency } from "@/lib/emergency";
import { guess, rank, replay } from "@/lib/matcher";
import { route } from "@/lib/router";
import type { Engine, RouteResponse, RouterOutput } from "@/lib/types";

// POST { message, localTime } -> RouteResponse
// No coordinates or personal data are sent anywhere (design doc 9.3).
export async function POST(request: Request) {
  const t0 = Date.now();
  const body = await request.json().catch(() => ({}));
  const message = typeof body.message === "string" ? body.message.slice(0, 300).trim() : "";
  const localTime = typeof body.localTime === "string" && /^\d{2}:\d{2}$/.test(body.localTime) ? body.localTime : "12:00";
  if (!message) return Response.json({ error: "empty" }, { status: 400 });

  // ① fixed rule layer: never waits for the model
  const emergency = detectEmergency(message);

  // ② + ③ trained router with validation (skipped when DEMO_MODE=on)
  const live = process.env.DEMO_MODE === "on" ? { result: null, error: "demo_mode" } : await route(message, localTime);

  let result: RouterOutput | null = live.result;
  let engine: Engine | null = result ? "model" : null;

  // Demo mode: the model is not reachable at all. A model that answered but failed validation
  // is NOT papered over: the user gets the category chips (design doc 7.4).
  if (!result && live.error !== "invalid_output" && live.error !== "timeout") {
    const rec = replay(message);
    if (rec && rec.item_id) {
      result = { category: rec.category, item_id: rec.item_id, urgency: rec.urgency, constraints: rec.constraints ?? [], say: rec.say ?? "" };
      engine = "replay";
    } else {
      const g = guess(message);
      result = g.result;
      engine = result ? "matcher" : null;
    }
  }

  const alternatives = rank(message)
    .map((r) => r.item_id)
    .filter((id) => id !== result?.item_id && id !== "none")
    .slice(0, 3);

  const res: RouteResponse = { emergency, result, error: live.error, engine, alternatives, ms: Date.now() - t0 };
  return Response.json(res);
}
