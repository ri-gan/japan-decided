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

// ---------- Symptom sheet (hospital and pharmacy cards). Picks are not saved: health is per visit ----------
type SymptomId = keyof ContentStrings["symptoms"];
type SinceId = keyof ContentStrings["since"];
export const SYMPTOMS: { id: SymptomId; ja: string }[] = [
  { id: "fever", ja: "熱" },
  { id: "cough", ja: "咳" },
  { id: "throat", ja: "喉の痛み" },
  { id: "headache", ja: "頭痛" },
  { id: "stomach", ja: "腹痛" },
  { id: "diarrhea", ja: "下痢" },
  { id: "nausea", ja: "吐き気" },
  { id: "dizzy", ja: "めまい" },
  { id: "rash", ja: "発疹" },
  { id: "tooth", ja: "歯の痛み" },
  { id: "injury", ja: "けが" },
];
export const SINCE: { id: SinceId; ja: string }[] = [
  { id: "today", ja: "今日" },
  { id: "yesterday", ja: "昨日" },
  { id: "days", ja: "2〜3日前" },
  { id: "week", ja: "1週間以上前" },
];
export type MedPick = { symptoms: string[]; since: string | null; chronic: boolean; meds: boolean };
export const NO_MED: MedPick = { symptoms: [], since: null, chronic: false, meds: false };

export function buildMedical(p: MedPick, allergyIds: string[], kind: "doctor" | "pharmacy", c: ContentStrings): Built | null {
  const sy = SYMPTOMS.filter((s) => p.symptoms.includes(s.id));
  if (!sy.length) return null;
  const since = SINCE.find((s) => s.id === p.since);
  const al = ALLERGENS.filter((a) => allergyIds.includes(a.id));
  const ja = [
    `${sy.map((s) => s.ja).join("・")}があります。`,
    since ? `${since.ja}からです。` : "",
    p.chronic ? "持病があります。" : "",
    p.meds ? "いつも飲んでいる薬があります。" : "",
    al.length ? `${al.map((a) => a.ja).join("・")}のアレルギーがあります。` : "",
    kind === "pharmacy" ? "合う薬を教えていただけますか？" : "診察を受けたいです。",
  ].join("");
  const meaning = [
    fmt(c.phrase.symptoms, { list: sy.map((s) => c.symptoms[s.id]).join(c.phrase.listSeparator) }),
    since ? c.since[since.id] : "",
    p.chronic ? c.phrase.chronic : "",
    p.meds ? c.phrase.meds : "",
    al.length ? fmt(c.phrase.allergy, { list: al.map((a) => c.allergens[a.id]).join(c.phrase.listSeparator) }) : "",
    kind === "pharmacy" ? c.phrase.askPharmacy : c.phrase.askDoctor,
  ].filter(Boolean).join(c.phrase.sentenceSeparator);
  return { ja, meaning };
}

// ---------- Lost item message (left-on-train and lost-item cards) ----------
type LostWhatId = keyof ContentStrings["lostWhat"];
type LostColorId = keyof ContentStrings["lostColor"];
type LostWhenId = keyof ContentStrings["lostWhen"];
export type LostWhereId = keyof ContentStrings["lostWhere"];
export const LOST_WHAT: { id: LostWhatId; ja: string }[] = [
  { id: "wallet", ja: "財布" },
  { id: "phone", ja: "スマートフォン" },
  { id: "bag", ja: "かばん" },
  { id: "umbrella", ja: "傘" },
  { id: "passport", ja: "パスポート" },
  { id: "camera", ja: "カメラ" },
  { id: "keys", ja: "鍵" },
  { id: "ic", ja: "交通系ICカード" },
];
export const LOST_COLOR: { id: LostColorId; ja: string }[] = [
  { id: "black", ja: "黒い" },
  { id: "white", ja: "白い" },
  { id: "red", ja: "赤い" },
  { id: "blue", ja: "青い" },
  { id: "brown", ja: "茶色の" },
  { id: "silver", ja: "銀色の" },
];
export const LOST_WHEN: { id: LostWhenId; ja: string }[] = [
  { id: "hour", ja: "1時間ほど前に" },
  { id: "morning", ja: "今朝" },
  { id: "today", ja: "今日" },
  { id: "yesterday", ja: "昨日" },
];
export const LOST_WHERE: { id: LostWhereId; ja: string }[] = [
  { id: "train", ja: "電車に" },
  { id: "taxi", ja: "タクシーに" },
  { id: "shop", ja: "お店に" },
  { id: "street", ja: "道で" },
];
export type LostPick = { what: string | null; color: string | null; when: string | null; where: string };

export function buildLost(p: LostPick, c: ContentStrings): Built | null {
  const what = LOST_WHAT.find((x) => x.id === p.what);
  if (!what) return null;
  const color = LOST_COLOR.find((x) => x.id === p.color);
  const when = LOST_WHEN.find((x) => x.id === p.when);
  const where = LOST_WHERE.find((x) => x.id === p.where) ?? LOST_WHERE[0];
  const verb = where.id === "street" ? "落としました" : "忘れました";
  const ja = `${when ? `${when.ja}、` : ""}${where.ja}${color?.ja ?? ""}${what.ja}を${verb}。届いていないか調べていただけますか？`;
  const thing = color ? fmt(c.phrase.lostThingColor, { color: c.lostColor[color.id], item: c.lostWhat[what.id] }) : fmt(c.phrase.lostThing, { item: c.lostWhat[what.id] });
  const meaning = fmt(c.phrase.lost, { thing, where: c.phrase.lostAt[where.id], when: when ? c.phrase.lostWhenText[when.id] : "" }).replace(/\s+([.,。])/g, "$1").replace(/\s{2,}/g, " ").trim().replace(/([가-힣])을\(를\)/g, (_, ch: string) => ch + koObject(ch));
  return { ja, meaning };
}

// Korean object particle: 을 after a syllable that ends in a consonant, 를 after a vowel.
function koObject(ch: string) {
  return (ch.charCodeAt(0) - 0xac00) % 28 ? "을" : "를";
}

// ---------- Quick questions for staff (ask_staff card) ----------
type AskId = keyof ContentStrings["askStaff"];
export const ASK_STAFF: { id: AskId; ja: string }[] = [
  { id: "spicy", ja: "これは辛いですか？" },
  { id: "receipt", ja: "領収書をください。" },
  { id: "hold", ja: "これを取り置きしていただけますか？" },
  { id: "tryOn", ja: "試着してもいいですか？" },
  { id: "bag", ja: "袋はいりません。" },
];
export function buildAsk(id: string, c: ContentStrings): Built | null {
  const q = ASK_STAFF.find((x) => x.id === id);
  return q ? { ja: q.ja, meaning: c.askStaff[q.id] } : null;
}
