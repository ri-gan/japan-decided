"use client";

import Link from "next/link";
import { useState } from "react";
import compare from "@/data/compare.json";
import { catalogById } from "@/lib/catalog";
import { at, fmt, itemText, useT } from "@/lib/strings";
import type { RouteResponse } from "@/lib/types";
import { ArrowLeft } from "../components/Icons";

type Pred = { item_id: string | null; urgency: string | null };

const URGENCY_STYLE: Record<string, string> = {
  emergency: "bg-shu text-white",
  high: "bg-orange-100 text-orange-800",
  medium: "bg-amber-50 text-amber-800",
  low: "bg-stone-100 text-stone-600",
};

function Verdict({ pred, gold }: { pred: Pred; gold: Pred }) {
  const { t, c } = useT();
  const item = pred.item_id ? catalogById.get(pred.item_id) : undefined;
  const right = pred.item_id === gold.item_id && pred.urgency === gold.urgency;
  return (
    <div className={`flex-1 rounded-2xl border-t-[3px] bg-white p-4 ring-1 ring-stone-200 ${right ? "border-t-emerald-600" : "border-t-red-600"}`}>
      <p className={`text-xs font-bold tracking-widest ${right ? "text-emerald-700" : "text-red-700"}`}>
        {right ? t.comparePage.right : t.comparePage.wrong}
      </p>
      <p className="mt-1 font-semibold text-ink">{item ? itemText(c, item).title : pred.item_id ?? t.comparePage.noAnswer}</p>
      {pred.urgency ? (
        <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${URGENCY_STYLE[pred.urgency] ?? ""}`}>
          {at<string>(c.compare.urgency, pred.urgency) ?? pred.urgency}
        </span>
      ) : null}
    </div>
  );
}

export default function ComparePage() {
  const [live, setLive] = useState<Record<number, RouteResponse | "loading">>({});
  const { t, c } = useT();
  const title = (id: string) => {
    const it = catalogById.get(id);
    return it ? itemText(c, it).title : id;
  };

  async function runLive(i: number, message: string, localTime: string) {
    setLive((s) => ({ ...s, [i]: "loading" }));
    const r = await fetch("/api/route", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, localTime }),
    });
    const data: RouteResponse = await r.json();
    setLive((s) => ({ ...s, [i]: data }));
  }

  return (
    <main className="pb-nav mx-auto w-full max-w-3xl px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <Link href="/how" className="flex items-center gap-1 text-sm font-medium text-stone-500">
        <ArrowLeft size={16} /> {t.common.howItWorks}
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink">{t.comparePage.title}</h1>
      <p className="mt-2 text-stone-600">
        {fmt(t.comparePage.intro, { model: compare.base_model, count: compare.eval_rows })}
      </p>

      <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {compare.metrics.map((m, i) => (
          <div key={m.label} className="rounded-2xl bg-white p-4 ring-1 ring-stone-200">
            <p className="text-xs text-stone-500">{c.compare.metrics[i] ?? m.label}</p>
            <p className="mt-2 text-sm text-stone-400 line-through">{m.base}</p>
            <p className="text-2xl font-bold tracking-tight text-ai">{m.trained}</p>
          </div>
        ))}
      </section>
      <p className="mt-2 text-xs text-stone-500">{c.compare.note}</p>

      <section className="mt-8 flex flex-col gap-6">
        {compare.examples.map((ex, i) => {
          const l = live[i];
          return (
            <article key={i} className="rounded-[22px] bg-stone-50 p-5 ring-1 ring-stone-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">{c.compare.tags[i] ?? ex.tag}</p>
              <p className="mt-2 text-lg font-medium text-ink">“{ex.message}”</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="flex flex-col">
                  <p className="mb-2 text-xs text-stone-500">{t.comparePage.before}</p>
                  <Verdict pred={ex.base} gold={ex.gold} />
                </div>
                <div className="flex flex-col">
                  <p className="mb-2 text-xs font-semibold text-ai">{t.comparePage.after}</p>
                  <Verdict pred={ex.trained} gold={ex.gold} />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => runLive(i, ex.message, ex.local_time)}
                  className="shrink-0 rounded-full bg-ai px-4 py-2 text-sm font-semibold text-white"
                >
                  {t.comparePage.runLive}
                </button>
                {l === "loading" ? <span className="text-sm text-stone-500">…</span> : null}
                {l && l !== "loading" ? (
                  <span className="text-sm text-stone-700">
                    {[
                      l.result ? `${title(l.result.item_id)} · ${at<string>(c.compare.urgency, l.result.urgency) ?? l.result.urgency}` : fmt(t.comparePage.noCard, { error: l.error ?? "" }),
                      l.emergency.length ? fmt(t.comparePage.ruleLayer, { hits: l.emergency.join(", ") }) : "",
                      t.comparePage.engine[l.engine ?? "none"],
                      `${l.ms} ms`,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                ) : null}
              </div>
            </article>
          );
        })}
      </section>
      <p className="mt-6 text-xs text-stone-400">{fmt(t.comparePage.footer, { date: compare.recorded, base: compare.base_model, trained: c.compare.trainedModel })}</p>
    </main>
  );
}
