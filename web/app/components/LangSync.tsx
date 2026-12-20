"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { catalogById } from "@/lib/catalog";
import { itemText, useT } from "@/lib/strings";

const BRAND = "Japan, decided.";
const PAGE: Record<string, "saved" | "leaving" | "how" | "catalog" | "compare" | "sos"> = {
  "/saved": "saved",
  "/leaving": "leaving",
  "/how": "how",
  "/catalog": "catalog",
  "/compare": "compare",
  "/sos": "sos",
};

// The language is chosen on the phone, so the server always sends English. Once the page is
// open, this sets <html lang> and the tab title to the chosen language.
export function LangSync() {
  const path = usePathname();
  const { c, lang } = useT();
  useEffect(() => {
    document.documentElement.lang = lang;
    const item = path.startsWith("/card/") ? catalogById.get(path.slice(6)) : undefined;
    const title = item ? itemText(c, item).title : PAGE[path] ? c.meta[PAGE[path]].title : null;
    const want = path === "/" ? BRAND : title ? `${title} · ${BRAND}` : null;
    if (!want) return;
    // The server's English title can arrive after this runs (it is streamed), so keep it in step.
    const apply = () => {
      if (document.title !== want) document.title = want;
    };
    apply();
    const seen = new MutationObserver(apply);
    seen.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => seen.disconnect();
  }, [path, lang, c]);
  return null;
}
