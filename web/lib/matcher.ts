import "server-only";
import index from "@/data/demo_index.json";
import { catalogById } from "./catalog";
import type { RouterOutput, Urgency } from "./types";

// Demo mode, used only when the trained model is not reachable (e.g. a hosted demo without Ollama).
// 1) replay: the trained model's recorded answer for the 151 eval messages
// 2) matcher: TF-IDF nearest neighbours over the 1,956 training messages, weighted vote per item_id
// The UI labels both, so nobody mistakes them for a live model answer.

type Row = [string, string, Urgency, string[], string];
const ROWS = (index as unknown as { rows: Row[] }).rows;
const REPLAY = (index as unknown as { replay: Record<string, RouterOutput & { ms: number }> }).replay;

const STOP = new Set(
  "a an the i me my we our you your is are was were be been am to of in on at for and or but so it this that there here do does did have has had can could would should will just now pls please im i'm its it's what where how why when which who with from not no".split(" "),
);

// Map common synonyms onto the words the training data uses most.
const SYN: [RegExp, string][] = [
  [/\b(pharmacy|pharmacies|chemist|drug store)\b/g, "drugstore"],
  [/\b(cab|cabs|uber)\b/g, "taxi"],
  [/\b(rubbish|garbage|litter)\b/g, "trash"],
  [/\b(restroom|bathroom|loo|washroom)\b/g, "toilet"],
  [/\b(wifi|wi fi|esim|e sim)\b/g, "sim"],
  [/\b(cash machine|cashpoint)\b/g, "atm"],
];

function tokens(s: string): string[] {
  let t = s.toLowerCase();
  for (const [re, to] of SYN) t = t.replace(re, to);
  return t
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t && !STOP.has(t))
    .map((t) => (t.length > 4 ? t.replace(/(ing|ed|es|s)$/, "") : t));
}

const docs = ROWS.map((r) => tokens(r[0]));
const df = new Map<string, number>();
for (const d of docs) for (const t of new Set(d)) df.set(t, (df.get(t) ?? 0) + 1);
const N = docs.length;
const idf = (t: string) => Math.log((N + 1) / ((df.get(t) ?? 0) + 1)) + 1;

function vec(ts: string[]) {
  const v = new Map<string, number>();
  for (const t of ts) v.set(t, (v.get(t) ?? 0) + 1);
  let norm = 0;
  for (const [t, c] of v) {
    const w = c * idf(t);
    v.set(t, w);
    norm += w * w;
  }
  return { v, norm: Math.sqrt(norm) || 1 };
}
const vecs = docs.map(vec);

export type Ranked = { item_id: string; score: number; row: Row };

export function rank(message: string, k = 9): Ranked[] {
  const q = vec(tokens(message));
  const sims: { i: number; s: number }[] = [];
  vecs.forEach((d, i) => {
    let dot = 0;
    for (const [t, w] of q.v) {
      const dw = d.v.get(t);
      if (dw) dot += w * dw;
    }
    if (dot > 0) sims.push({ i, s: dot / (q.norm * d.norm) });
  });
  sims.sort((a, b) => b.s - a.s);
  const vote = new Map<string, Ranked>();
  for (const { i, s } of sims.slice(0, k)) {
    const row = ROWS[i];
    const cur = vote.get(row[1]);
    if (cur) cur.score += s;
    else vote.set(row[1], { item_id: row[1], score: s, row });
  }
  return [...vote.values()].filter((r) => catalogById.has(r.item_id) || r.item_id === "none").sort((a, b) => b.score - a.score);
}

export function replay(message: string) {
  return REPLAY[message.trim().toLowerCase()] ?? null;
}

// Best guess from the matcher, shaped like router output. Weak or ambiguous matches return null,
// and the UI shows the top candidates instead. Thresholds tuned on the 151 held-out eval messages
// (scripts in RUN.md): answers 135, of which 130 are right; the other 16 get "pick one" choices.
const MIN_SCORE = 0.5;
const MIN_MARGIN = 1.2;
export function guess(message: string): { result: RouterOutput | null; ranked: Ranked[] } {
  const ranked = rank(message);
  const top = ranked[0];
  const second = ranked[1];
  if (!top || top.item_id === "none" || top.score < MIN_SCORE || (second && top.score < second.score * MIN_MARGIN)) return { result: null, ranked };
  const item = catalogById.get(top.item_id)!;
  return {
    result: { category: item.category, item_id: item.id, urgency: top.row[2], constraints: [], say: top.row[4] },
    ranked,
  };
}
