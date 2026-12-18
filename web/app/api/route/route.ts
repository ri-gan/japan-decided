import { detectEmergency } from "@/lib/emergency";
import { route } from "@/lib/router";
import type { RouteResponse } from "@/lib/types";

// POST { message, localTime } -> RouteResponse
// No coordinates or personal data are sent anywhere (design doc 9.3).
export async function POST(request: Request) {
  const t0 = Date.now();
  const body = await request.json().catch(() => ({}));
  const message = typeof body.message === "string" ? body.message.slice(0, 300).trim() : "";
  const localTime = typeof body.localTime === "string" && /^\d{2}:\d{2}$/.test(body.localTime) ? body.localTime : "12:00";
  if (!message) return Response.json({ error: "empty" }, { status: 400 });

  const emergency = detectEmergency(message);
  const { result, error } = await route(message, localTime);
  const res: RouteResponse = { emergency, result, error, ms: Date.now() - t0 };
  return Response.json(res);
}
