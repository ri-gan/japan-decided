// Measure the fixed rule layer on non-English messages (ja, zh-Hans, zh-Hant, ko).
// Both sets were written separately from the rules. Tune on the first; report the held-out one.
// Run: node scripts/emergency_check_multilang.ts [data/eval/emergency_multilang_holdout.jsonl]
import { readFileSync } from "node:fs";
import { detectEmergency } from "../web/lib/emergency.ts";
const file = process.argv[2] ?? "data/eval/emergency_multilang.jsonl";

const rows = readFileSync(file, "utf8").split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l));
const by: Record<string, { emg: number; caught: number; safety: number; safetyCaught: number; none: number; fp: number }> = {};
const misses: string[] = [], fps: string[] = [];
for (const r of rows) {
  const s = (by[r.lang] ??= { emg: 0, caught: 0, safety: 0, safetyCaught: 0, none: 0, fp: 0 });
  const hits = detectEmergency(r.text);
  if (r.expect === "call_119" || r.expect === "call_110") {
    s.emg++;
    if (hits.includes(r.expect)) s.caught++; else misses.push(`${r.lang} [${r.expect}] got=${hits.join(",") || "-"} | ${r.text}`);
  } else if (r.expect === "safety_tips") {
    s.safety++;
    if (hits.includes("safety_tips")) s.safetyCaught++; else misses.push(`${r.lang} [safety_tips] got=${hits.join(",") || "-"} | ${r.text}`);
  } else {
    s.none++;
    if (hits.length) { s.fp++; fps.push(`${r.lang} ${hits.join(",")} | ${r.text}`); }
  }
}
for (const [l, s] of Object.entries(by)) console.log(`${l}: 119/110 ${s.caught}/${s.emg}, safety_tips ${s.safetyCaught}/${s.safety}, extra buttons ${s.fp}/${s.none}`);
console.log("--- misses"); misses.forEach((m) => console.log(m));
console.log("--- extra buttons"); fps.forEach((m) => console.log(m));
