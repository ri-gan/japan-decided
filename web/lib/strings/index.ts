// Every piece of text the app shows comes from here, in the language chosen on the home screen.
// UI strings: lib/strings/<lang>.ts. Content (cards, checklists, page prose): lib/content/<lang>.ts.
// English (en.ts) is the source; the other files have the same keys (checked by tsc).
// Translations were self-reviewed; a native-speaker check is still recommended before a public launch.
import { useStore } from "../client";
import type { CatalogItem } from "../types";
import type { ContentStrings, Lang, UiStrings } from "./types";
import { at } from "./fmt";
import { en } from "./en";
import { ja } from "./ja";
import { zhHans } from "./zh-Hans";
import { zhHant } from "./zh-Hant";
import { ko } from "./ko";
import { en as cEn } from "../content/en";
import { ja as cJa } from "../content/ja";
import { zhHans as cZhHans } from "../content/zh-Hans";
import { zhHant as cZhHant } from "../content/zh-Hant";
import { ko as cKo } from "../content/ko";

export type { ContentStrings, Lang, UiStrings } from "./types";

export const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "ja", label: "日本語" },
  { id: "zh-Hans", label: "简体中文" },
  { id: "zh-Hant", label: "繁體中文" },
  { id: "ko", label: "한국어" },
];

// Locale for dates.
export const LOCALE: Record<Lang, string> = { en: "en-GB", ja: "ja-JP", "zh-Hans": "zh-CN", "zh-Hant": "zh-TW", ko: "ko-KR" };

export const UI: Record<Lang, UiStrings> = { en, ja, "zh-Hans": zhHans, "zh-Hant": zhHant, ko };
export const CONTENT: Record<Lang, ContentStrings> = { en: cEn, ja: cJa, "zh-Hans": cZhHans, "zh-Hant": cZhHant, ko: cKo };

export { at, fmt } from "./fmt";

type ItemText = { readonly title: string; readonly first_step: string; readonly source?: string; readonly alt_source?: string };

// A card's text in the current language. source is null for cards we wrote ourselves.
export function itemText(c: ContentStrings, item: CatalogItem) {
  const x = at<ItemText>(c.items, item.id);
  return {
    title: x?.title ?? item.title,
    first_step: x?.first_step ?? item.first_step,
    source: item.source === "none" ? null : (x?.source ?? item.source),
    alt_source: x?.alt_source ?? item.alt_source ?? null,
  };
}

export function categoryLabel(c: ContentStrings, id: string): string {
  return at<{ readonly label: string }>(c.categories, id)?.label ?? id;
}

// t: UI strings, c: content, both in the language chosen on the home screen (kept in this browser).
export function useT(): { t: UiStrings; c: ContentStrings; lang: Lang } {
  const { lang } = useStore();
  const l: Lang = lang in UI ? lang : "en";
  return { t: UI[l], c: CONTENT[l], lang: l };
}
