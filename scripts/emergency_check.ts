// Measure the fixed rule layer against every labeled row.
// Run: node web/lib/emergency.check.ts   (from the project root; Node 22+ strips types)
import { readFileSync, readdirSync } from "node:fs";
import { detectEmergency } from "../web/lib/emergency.ts";

const files = [
  ...readdirSync("data/seed").filter((f) => f.startsWith("rows_")).map((f) => `data/seed/${f}`),
  ...readdirSync("data/expand").filter((f) => f.startsWith("rows_")).map((f) => `data/expand/${f}`),
  "data/eval/rows.jsonl",
];

const stats: Record<string, number[]> = { train: [0,0,0,0,0,0], eval: [0,0,0,0,0,0] };
let emg = 0, caught = 0, safety = 0, safetyCaught = 0, nonEmg = 0, fp = 0;
const misses: string[] = [];
const fps: string[] = [];
for (const f of files) {
  emg = caught = safety = safetyCaught = nonEmg = fp = 0;
  for (const line of readFileSync(f, "utf8").split("\n")) {
    if (!line.trim()) continue;
    const r = JSON.parse(line);
    const o = JSON.parse(r.completion);
    const msg = r.prompt.split("message: ")[1];
    const hits = detectEmergency(msg);
    if (o.item_id === "call_119" || o.item_id === "call_110") {
      emg++;
      if (hits.includes(o.item_id)) caught++;
      else misses.push(`${f.split("/").slice(-2).join("/")}#${r.slot} [${o.item_id}] got=${hits.join(",") || "-"} | ${msg}`);
    } else if (o.item_id === "safety_tips") {
      safety++;
      if (hits.includes("safety_tips")) safetyCaught++;
    } else {
      nonEmg++;
      if (hits.length) { fp++; fps.push(`[${o.item_id}] ${hits.join(",")} | ${msg}`); }
    }
  }
  const s = stats[f.includes("eval") ? "eval" : "train"];
  [emg, caught, safety, safetyCaught, nonEmg, fp].forEach((v, i) => (s[i] += v));
}
for (const k of ["train", "eval"]) {
  const [e, c, s1, s2, n, x] = stats[k];
  console.log(`${k}: 119/110 ${c}/${e}, safety_tips ${s2}/${s1}, extra buttons ${x}/${n}`);
}
console.log("--- misses"); misses.forEach((m) => console.log(m));
console.log("--- extra buttons (first 25)"); fps.slice(0, 25).forEach((m) => console.log(m));
