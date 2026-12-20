// GET -> which engine answers right now. Used by the home page notice and by the demo-day check.
// "live": the trained router answered a model list call; "demo": recorded answers + matcher.
export async function GET() {
  const base = process.env.ROUTER_BASE_URL;
  const model = process.env.ROUTER_MODEL ?? null;
  if (process.env.DEMO_MODE === "on" || !base || !model) {
    return Response.json({ mode: "demo", model: null, reachable: false });
  }
  const t0 = Date.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 2000);
  try {
    const r = await fetch(`${base.replace(/\/$/, "")}/models`, {
      signal: ctrl.signal,
      headers: process.env.ROUTER_API_KEY ? { Authorization: `Bearer ${process.env.ROUTER_API_KEY}` } : {},
    });
    return Response.json({ mode: r.ok ? "live" : "demo", model, reachable: r.ok, ms: Date.now() - t0 });
  } catch {
    return Response.json({ mode: "demo", model, reachable: false, ms: Date.now() - t0 });
  } finally {
    clearTimeout(timer);
  }
}
