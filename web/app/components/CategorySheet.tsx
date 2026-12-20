"use client";

import { useEffect } from "react";
import { catalog } from "@/lib/catalog";
import { at, categoryLabel, fmt, useT } from "@/lib/strings";
import { hue } from "@/lib/theme";
import { ItemRow } from "./Card";
import { CATEGORY_ICON, X } from "./Icons";

// Bottom sheet listing one topic's services. Browsing works without typing anything.
export function CategorySheet({ category, onClose, onPick }: { category: string; onClose: () => void; onPick?: (id: string) => void }) {
  const items = catalog.filter((x) => x.category === category);
  const Icon = CATEGORY_ICON[category] ?? CATEGORY_ICON.none;
  const h = hue(category);
  const { t, c } = useT();
  const label = categoryLabel(c, category);
  const blurb = at<{ readonly label: string; readonly blurb?: string }>(c.categories, category)?.blurb;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true" aria-label={label}>
      <button type="button" aria-hidden="true" tabIndex={-1} onClick={onClose} className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
      <div className="rise relative max-h-[80vh] w-full max-w-md overflow-y-auto rounded-t-[28px] bg-background pb-safe">
        <div className={`sticky top-0 flex items-center justify-between border-b border-stone-100 bg-white px-5 pt-3 pb-4`}>
          <span className="absolute top-2 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-stone-300" />
          <h2 className="mt-4 flex items-center gap-3 text-ink">
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${h.chip}`}>
              <Icon size={21} />
            </span>
            <span>
              <span className="block text-lg leading-tight font-bold">{label}</span>
              <span className={`block text-xs font-semibold ${h.ink}`}>
                {blurb ? fmt(t.categorySheet.count, { count: items.length, blurb }) : items.length}
              </span>
            </span>
          </h2>
          <button type="button" onClick={onClose} className="mt-4 flex h-9 w-9 items-center justify-center rounded-full bg-white ring-1 ring-stone-200" aria-label={t.common.close}>
            <X size={18} />
          </button>
        </div>
        <ul className="mx-4 mt-3 mb-4 divide-y divide-stone-100 overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200/80">
          {items.map((it) => (
            <li key={it.id}>
              <ItemRow item={it} onClick={onPick ? () => onPick(it.id) : undefined} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
