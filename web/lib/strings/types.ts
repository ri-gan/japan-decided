import type { en as uiEn } from "./en";
import type { en as contentEn } from "../content/en";

export type Lang = "en" | "ja" | "zh-Hans" | "zh-Hant" | "ko";

// Same keys and list lengths as the English source, any string as the value.
export type DeepString<T> = T extends string ? string : { readonly [K in keyof T]: DeepString<T[K]> };

export type UiStrings = DeepString<typeof uiEn>;
export type ContentStrings = DeepString<typeof contentEn>;
