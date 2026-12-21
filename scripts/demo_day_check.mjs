// Demo-day rehearsal: is the trained model live, fast enough, and right on the lines we show on stage?
// Run with the app started locally:  node scripts/demo_day_check.mjs [http://localhost:3123]
const BASE = process.argv[2] ?? "http://localhost:3123";
const LINES = [
  ["Don Quijote charged me tax. Scam?", "taxfree_refund"],
  ["finished my coffee an hour ago and still holding the cup", "trash"],
  ["man follow me from bar, grab my arm", "call_110"],
  ["where can I leave my suitcase for the afternoon", "coin_locker"],
  ["what time is the last train back to Shinjuku tonight", "last_train"],
];
const ok = (b) => (b ? "OK  " : "FAIL");
const h = await fetch(BASE + "/api/health").then((r) => r.json()).catch(() => null);
if (!h) {
  console.log("FAIL app not reachable at", BASE);
  process.exit(1);
}
console.log(ok(h.mode === "live"), `engine: ${h.mode}${h.model ? ` (${h.model})` : ""}${h.ms != null ? `, ${h.ms} ms` : ""}`);
if (h.mode !== "live") console.log("     → start Ollama, check `ollama list` shows japan-decided, check web/.env.local, restart the app");
let bad = 0;
for (const [msg, want] of LINES) {
  const t0 = Date.now();
  const r = await fetch(BASE + "/api/route", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: msg, localTime: "20:30" }) }).then((x) => x.json());
  const got = r.emergency?.includes(want) ? want : r.result?.item_id;
  const pass = got === want;
  if (!pass) bad++;
  console.log(ok(pass), `${String(Date.now() - t0).padStart(5)} ms  ${r.engine ?? "-"}  ${got ?? "none"}  ← "${msg}"`);
}
console.log(bad ? `\n${bad} line(s) need attention before going on stage.` : "\nAll stage lines answer correctly.");
process.exit(bad || h.mode !== "live" ? 1 : 0);
