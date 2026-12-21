// Mechanical check of the UI translations against the English source.
//   node scripts/i18n_check.ts [lang ...]     (default: ja zh-Hans zh-Hant ko)
// For each string: same key, same {placeholders}, same digit runs, same URLs, same *emphasis* count,
// same Japanese runs (text shown to staff), and not left in English. Also writes data/i18n/flat_<lang>.json
// ([{key, en, tr}]) for the Neon proofread (scripts/neon_proof.py). Exit code 1 if any problem.
import { mkdirSync, writeFileSync } from "node:fs";
import { en as uiEn } from "../web/lib/strings/en.ts";
import { en as cEn } from "../web/lib/content/en.ts";
import { ja as uiJa } from "../web/lib/strings/ja.ts";
import { ja as cJa } from "../web/lib/content/ja.ts";
import { zhHans as uiZs } from "../web/lib/strings/zh-Hans.ts";
import { zhHans as cZs } from "../web/lib/content/zh-Hans.ts";
import { zhHant as uiZt } from "../web/lib/strings/zh-Hant.ts";
import { zhHant as cZt } from "../web/lib/content/zh-Hant.ts";
import { ko as uiKo } from "../web/lib/strings/ko.ts";
import { ko as cKo } from "../web/lib/content/ko.ts";

const TR: Record<string, [unknown, unknown]> = { ja: [uiJa, cJa], "zh-Hans": [uiZs, cZs], "zh-Hant": [uiZt, cZt], ko: [uiKo, cKo] };
const langs = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(TR);

function flat(o: unknown, p: string, out: Map<string, string>) {
  if (typeof o === "string") out.set(p, o);
  else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) flat(v, p ? `${p}.${k}` : k, out);
  return out;
}
const runs = (s: string, re: RegExp) => (s.match(re) ?? []).sort().join("|");
const PH = /\{[a-zA-Z_]+\}/g;
const DIG = /\d+/g;
const URL = /https?:\/\/\S+/g;
// Japanese-only runs (kana present, or kanji next to kana). Chinese translations share kanji, so only
// runs that contain kana are compared; pure-kanji staff text is covered by the proofread.
const KANA = /[\u3040-\u30ff][\u3040-\u30ff\u4e00-\u9fff々ー・]*/g;
// Strings that may legitimately stay identical to English (brand, signal words, units, tokens).
const SAME_OK = /^(Japan, decided\.|SOS|119|110|IC|QR|ATM|SIM|Wi-Fi|OK|ms|s|m|km|¥|[\s\d.,:;!?·•—–\-/()+%¥{}*a-z_→←↑↓]*)$/;
// Product and service names that are written in English in every language.
const NAMES_OK = new Set(["Coin Locker Navi", "Adaptive Data", "AutoScientist", "Visit Japan Web", "Safety tips", "Toilet Search", "Google Maps", "OpenStreetMap", "Adaption", "Ollama", "LoRA", "JSON", "Qwen3-4B-Base", "Japan Visitor Hotline", "7-Eleven", "ATM"]);
// "1 Nov 2026" may become "2026年11月1日": a month name in English may turn into its number.
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
// Brand names whose digits a translation may spell out (セブン-イレブン, 세븐일레븐).
function digitsOk(e: string, t: string) {
  if (e.includes("7-Eleven") && /セブン|세븐|7-Eleven/.test(t)) { e = e.replaceAll("7-Eleven", ""); t = t.replaceAll("7-Eleven", ""); }
  const want = (e.match(DIG) ?? []).slice();
  const got = (t.match(DIG) ?? []).slice();
  for (const d of want) { const i = got.indexOf(d); if (i < 0) return false; got.splice(i, 1); }
  const months = MONTHS.map((m, i) => (new RegExp(`\\b${m}`, "i").test(e) ? String(i + 1) : null)).filter(Boolean) as string[];
  return got.every((d) => months.includes(d) || months.includes(String(Number(d))));
}

const en = new Map([...flat(uiEn, "ui", new Map()), ...flat(cEn, "c", new Map())]);
let bad = 0;
mkdirSync("data/i18n", { recursive: true });
for (const lang of langs) {
  const [ui, c] = TR[lang];
  const tr = new Map([...flat(ui, "ui", new Map()), ...flat(c, "c", new Map())]);
  const probs: string[] = [];
  const left: string[] = [];
  for (const [k, e] of en) {
    const t = tr.get(k);
    if (t === undefined) { probs.push(`missing  ${k}`); continue; }
    if (runs(e, PH) !== runs(t, PH)) probs.push(`placeholder ${k}: ${runs(e, PH)} -> ${runs(t, PH)}`);
    if (!digitsOk(e, t)) probs.push(`digits   ${k}: "${e}" -> "${t}"`);
    if (runs(e, URL) !== runs(t, URL)) probs.push(`url      ${k}`);
    if ((e.match(/\*/g) ?? []).length !== (t.match(/\*/g) ?? []).length) probs.push(`emphasis ${k}`);
    if (lang !== "ja" && runs(e, KANA) && runs(e, KANA) !== runs(t, KANA)) probs.push(`japanese ${k}: ${runs(e, KANA)} -> ${runs(t, KANA)}`);
    if (lang === "ja" && runs(e, KANA) && !runs(e, KANA).split("|").every((r) => t.includes(r))) probs.push(`japanese ${k}: ${runs(e, KANA)} not kept`);
    if (t === e && e.trim() && !SAME_OK.test(e.trim()) && !NAMES_OK.has(e.trim())) left.push(k);
  }
  for (const k of tr.keys()) if (!en.has(k)) probs.push(`extra    ${k}`);
  writeFileSync(`data/i18n/flat_${lang}.json`, JSON.stringify([...en].filter(([k]) => tr.has(k)).map(([k, e]) => ({ key: k, en: e, tr: tr.get(k) })), null, 1));
  console.log(`== ${lang}: ${en.size} strings, ${probs.length} problem(s), ${left.length} still English`);
  probs.forEach((p) => console.log("  " + p));
  left.slice(0, 15).forEach((k) => console.log(`  english  ${k}: "${en.get(k)}"`));
  if (left.length > 15) console.log(`  ... and ${left.length - 15} more still English`);
  bad += probs.length + left.length;
}
process.exit(bad ? 1 : 0);
