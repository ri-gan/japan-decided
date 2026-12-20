// The Japanese side of everything shown to staff or people nearby. Same in every UI language.
// What each line means to the traveller is in lib/content/<lang>.ts (show, sos, allergens, diets,
// phrase, staffReplies).
import { fmt } from "./strings/fmt";
import type { ContentStrings } from "./strings/types";

// Lines to show people around you in an emergency (SOS screen). Meanings: content sos, same order.
export const SOS_PHRASES: { ja: string }[] = [
  { ja: "救急車を呼んでください。" },
  { ja: "警察を呼んでください。" },
  { ja: "助けてください。" },
  { ja: "日本語が話せません。英語を話せる人はいますか？" },
  { ja: "ここの住所を教えてください。" },
];

// ---------- Phrase builders: the traveller fills a blank from a fixed list; nothing is generated ----------
export type Opt = { id: string; ja: string };
type AllergenId = keyof ContentStrings["allergens"];
type DietId = keyof ContentStrings["diets"];
type ReplyId = keyof ContentStrings["staffReplies"];

// Japan's 9 mandatory allergen labels (incl. cashew from Apr 2026) + common extras.
export const ALLERGENS: { id: AllergenId; ja: string }[] = [
  { id: "peanut", ja: "落花生（ピーナッツ）" },
  { id: "shrimp", ja: "えび" },
  { id: "crab", ja: "かに" },
  { id: "walnut", ja: "くるみ" },
  { id: "cashew", ja: "カシューナッツ" },
  { id: "wheat", ja: "小麦" },
  { id: "buckwheat", ja: "そば" },
  { id: "egg", ja: "卵" },
  { id: "milk", ja: "乳製品" },
  { id: "soy", ja: "大豆" },
  { id: "sesame", ja: "ごま" },
  { id: "fish", ja: "魚" },
  { id: "shellfish", ja: "貝類" },
];

export const DIETS: { id: DietId; ja: string }[] = [
  { id: "vegetarian", ja: "肉と魚は食べられません。" },
  { id: "vegan", ja: "肉、魚、卵、乳製品は食べられません。" },
  { id: "halal", ja: "豚肉とアルコールは食べられません。" },
];

// ja: shown to staff. meaning: the same line in the traveller's language. big: e.g. a taxi address.
export type Built = { ja: string; meaning: string; big?: string };

export function buildAllergy(ids: string[], severe: boolean, c: ContentStrings): Built | null {
  const picked = ALLERGENS.filter((a) => ids.includes(a.id));
  if (!picked.length) return null;
  const ja = picked.map((a) => a.ja).join("・");
  const list = picked.map((a) => c.allergens[a.id]).join(c.phrase.listSeparator);
  const meaning = [fmt(c.phrase.allergy, { list }), severe ? c.phrase.allergySevere : "", c.phrase.allergyAsk].filter(Boolean).join(c.phrase.sentenceSeparator);
  return {
    ja: `${ja}のアレルギーがあります。${severe ? "少量でも危険です。" : ""}${ja}を使っていない料理はありますか？`,
    meaning,
  };
}

export function buildDiet(id: string, c: ContentStrings): Built | null {
  const d = DIETS.find((x) => x.id === id);
  return d ? { ja: `${d.ja}食べられる料理はありますか？`, meaning: c.diets[d.id].meaning + c.phrase.sentenceSeparator + c.phrase.dietAsk } : null;
}

export function buildTaxi(dest: string, c: ContentStrings): Built | null {
  const d = dest.trim();
  return d ? { ja: "ここまでお願いします。", meaning: c.show.taxi, big: d } : null;
}

// Staff answer by tapping; the traveller reads the meaning in their language (content staffReplies).
export const STAFF_REPLIES: { id: ReplyId; ja: string }[] = [
  { id: "yes", ja: "はい" },
  { id: "no", ja: "いいえ" },
  { id: "wait", ja: "少々お待ちください" },
  { id: "there", ja: "あちらです" },
  { id: "none", ja: "ありません" },
  { id: "unknown", ja: "わかりません" },
];
