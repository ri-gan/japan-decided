"use client";

import Link from "next/link";
import { useState } from "react";
import { catalog } from "@/lib/catalog";
import { CATEGORY_IDS } from "@/lib/constants";
import { categoryLabel, fmt, itemText, useT } from "@/lib/strings";
import { hue } from "@/lib/theme";
import { CATEGORY_ICON } from "../components/Icons";
import { ItemRow } from "../components/Card";
import { Search, X } from "../components/Icons";

export default function CatalogPage() {
  const [q, setQ] = useState("");
  const { t, c } = useT();
  const groups = [...CATEGORY_IDS, "emergency", "none"];
  const needle = q.trim().toLowerCase();
  // Search the card in the screen's language and in English (ids and sources are English).
  const filtered = needle
    ? catalog.filter((it) => {
        const x = itemText(c, it);
        return [x.title, x.first_step, x.source, categoryLabel(c, it.category), it.title, it.first_step, it.source, it.category].join(" ").toLowerCase().includes(needle);
      })
    : catalog;

  return (
    <main className="pb-nav mx-auto w-full max-w-md px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <h1 className="text-3xl font-bold tracking-tight text-ink">{t.catalogPage.title}</h1>
      <p className="mt-1 text-stone-600">{fmt(t.catalogPage.intro, { count: catalog.length })}</p>

      <div className="sticky top-0 z-10 -mx-5 mt-5 bg-background/95 px-5 py-2 backdrop-blur">
        <label className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 ring-1 ring-stone-200 focus-within:ring-2 focus-within:ring-ai">
          <Search size={18} className="text-stone-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.catalogPage.searchPlaceholder} className="min-w-0 flex-1 bg-transparent outline-none" aria-label={t.catalogPage.searchAria} />
          {q ? (
            <button type="button" onClick={() => setQ("")} aria-label={t.catalogPage.clearSearch}>
              <X size={16} />
            </button>
          ) : null}
        </label>
      </div>

      {groups.map((id) => {
        const items = filtered.filter((it) => it.category === id);
        if (!items.length) return null;
        return (
          <section key={id} className="mt-6">
            <h2 className="flex items-center gap-2 px-1 text-[13px] font-bold tracking-[0.06em] uppercase">
              <span className={`flex h-6 w-6 items-center justify-center rounded-lg ${hue(id).chip}`}>
                <TopicIcon id={id} />
              </span>
              <span className={hue(id).ink}>{categoryLabel(c, id)}</span>
              <span className="tnum text-stone-400">{items.length}</span>
            </h2>
            <ul className="mt-2.5 divide-y divide-stone-100 overflow-hidden rounded-3xl bg-white ring-1 ring-stone-200/80">
              {items.map((it) => (
                <li key={it.id}>
                  <ItemRow item={it} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {!filtered.length ? (
        <p className="mt-8 text-center text-stone-500">
          {t.catalogPage.noMatch}{" "}
          <Link href="/" className="underline">
            {t.catalogPage.noMatchLink}
          </Link>
        </p>
      ) : null}
    </main>
  );
}

function TopicIcon({ id }: { id: string }) {
  const I = CATEGORY_ICON[id] ?? CATEGORY_ICON.none;
  return <I size={13} />;
}
