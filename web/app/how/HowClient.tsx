"use client";

import Link from "next/link";
import compare from "@/data/compare.json";
import { catalog } from "@/lib/catalog";
import { fmt, useT } from "@/lib/strings";
import { Em } from "../components/Em";
import { ArrowLeft, ArrowRight } from "../components/Icons";

// Colour of each layer's number, same order as content how.layers.
const LAYER_CLS = ["bg-shu text-white", "bg-ai text-white", "bg-ink text-white", "bg-amber-100 text-amber-900"];

export function HowClient() {
  const { t, c } = useT();
  const h = c.how;
  const counts = [catalog.length, catalog.length, catalog.length, compare.eval_rows];
  return (
    <main className="pb-nav mx-auto w-full max-w-2xl px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <Link href="/" className="flex items-center gap-1 text-sm font-medium text-stone-500">
        <ArrowLeft size={16} /> {t.common.home}
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink">{h.title}</h1>
      <p className="mt-2 text-stone-600">
        <Em text={h.intro} />
      </p>

      <ol className="mt-6 flex flex-col gap-3">
        {h.layers.map((l, i) => (
          <li key={i} className="rounded-3xl bg-white p-5 ring-1 ring-stone-200/80">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${LAYER_CLS[i]}`}>{i + 1}</span>
                <h2 className="text-lg font-semibold text-ink">{fmt(l.title, { count: catalog.length })}</h2>
              </div>
              <span className="shrink-0 rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-600">{l.tag}</span>
            </div>
            <p className="mt-2 pl-11 text-[15px] leading-relaxed text-stone-700">{l.body}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-10 text-xl font-semibold text-ink">{h.trainedTitle}</h2>
      <dl className="mt-3 divide-y divide-stone-100 overflow-hidden rounded-3xl bg-white ring-1 ring-stone-200/80">
        {h.data.map((row, i) => (
          <div key={i} className="grid grid-cols-[7.5rem_1fr] gap-3 px-5 py-3.5">
            <dt className="text-sm font-semibold text-ink">{row.k}</dt>
            <dd className="text-sm text-stone-700">{fmt(row.v, { count: counts[i] })}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {compare.metrics.map((m, i) => (
          <div key={m.label} className="rounded-2xl bg-white p-4 ring-1 ring-stone-200/80">
            <p className="text-xs leading-snug text-stone-500">{c.compare.metrics[i] ?? m.label}</p>
            <p className="mt-2 text-sm text-stone-400 line-through">{m.base}</p>
            <p className="text-2xl font-bold tracking-tight text-ai">{m.trained}</p>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-stone-500">{c.compare.note}</p>

      <Link href="/compare" className="mt-6 flex items-center justify-between rounded-2xl bg-ink px-5 py-4 font-semibold text-white">
        {h.compareLink} <ArrowRight size={18} />
      </Link>

      <h2 className="mt-10 text-xl font-semibold text-ink">{h.afterTitle}</h2>
      <p className="mt-2 text-[15px] text-stone-700">{h.afterIntro}</p>
      <ul className="mt-3 divide-y divide-stone-100 overflow-hidden rounded-2xl bg-white text-[15px] ring-1 ring-stone-200">
        {h.after.map((row, i) => (
          <li key={i} className="px-4 py-3">
            <span className="block font-semibold text-ink">{row.t}</span>
            <span className="block text-[13px] text-stone-600">{row.d}</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-ink">{h.privacyTitle}</h2>
      <p className="mt-2 text-[15px] text-stone-700">{h.privacy}</p>
    </main>
  );
}
