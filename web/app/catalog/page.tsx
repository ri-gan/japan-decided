"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { catalog } from "@/lib/catalog";
import { CATEGORIES } from "@/lib/constants";
import { ItemRow } from "../components/Card";
import { ArrowLeft, Search, X } from "../components/Icons";

export default function CatalogPage() {
  const [q, setQ] = useState("");
  const groups = [...CATEGORIES, { id: "emergency", label: "Emergency" }, { id: "none", label: "Anything else" }];
  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return catalog;
    return catalog.filter((c) => [c.title, c.first_step, c.source, c.category].join(" ").toLowerCase().includes(t));
  }, [q]);

  return (
    <main className="mx-auto w-full max-w-md px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-28">
      <Link href="/" className="flex items-center gap-1 text-sm font-medium text-stone-500">
        <ArrowLeft size={16} /> Home
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink">What we cover</h1>
      <p className="mt-1 text-stone-600">{catalog.length} official services, each link checked. One line takes you to the right one.</p>

      <div className="sticky top-0 z-10 -mx-5 mt-5 bg-background/95 px-5 py-2 backdrop-blur">
        <label className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 ring-1 ring-stone-200 focus-within:ring-2 focus-within:ring-ai">
          <Search size={18} className="text-stone-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: tax, toilet, SIM…" className="min-w-0 flex-1 bg-transparent outline-none" aria-label="Search services" />
          {q ? (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search">
              <X size={16} />
            </button>
          ) : null}
        </label>
      </div>

      {groups.map((g) => {
        const items = filtered.filter((c) => c.category === g.id);
        if (!items.length) return null;
        return (
          <section key={g.id} className="mt-6">
            <h2 className="text-xs font-bold tracking-wider text-stone-500 uppercase">{g.label}</h2>
            <ul className="mt-2 divide-y divide-stone-100 overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200/80">
              {items.map((c) => (
                <li key={c.id}>
                  <ItemRow item={c} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {!filtered.length ? (
        <p className="mt-8 text-center text-stone-500">
          Nothing matches. Try asking in one line on the{" "}
          <Link href="/" className="underline">
            home screen
          </Link>
          .
        </p>
      ) : null}
    </main>
  );
}
