"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useStore } from "@/lib/client";
import { LOCALE, at, fmt, useT } from "@/lib/strings";
import { Check, Depart, External, X } from "../components/Icons";

// "Leaving Japan" checklist. Every line is taken from the official pages linked at the bottom
// (Japan Tourism Agency tax-free page, JNTO departure-tax page), checked 2026-12-20.
const MLIT = "https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html";
const JNTO_TAX = "https://www.japan.travel/en/plan/international-tourist-tax/";

const CHECKED = "2026-12-20";

// Order of the steps in each section. Their text: lib/content/<lang>.ts (leaving, same order of sections).
const STEP_IDS = [
  ["pay", "min", "carry", "use"],
  ["kiosk", "result", "vjw", "transfer", "time"],
  ["refund", "deptax", "yen"],
];
const ALL_STEPS = STEP_IDS.flat();

const DAY = 86_400_000;
function deadline(date: string) {
  const d = new Date(`${date}T00:00:00`);
  return new Date(d.getTime() + 90 * DAY);
}
// Today's local midnight as a stable per-day snapshot (keeps render pure).
const today = () => new Date(new Date().toDateString()).getTime();
const noop = () => () => {};

export default function LeavingPage() {
  const { purchases, done, addPurchase, removePurchase, toggleDone } = useStore();
  const now = useSyncExternalStore(noop, today, () => 0);
  const { t, c, lang } = useT();
  const day = (d: Date) => d.toLocaleDateString(LOCALE[lang], { day: "numeric", month: "short", year: "numeric" });
  const [shop, setShop] = useState("");
  const [date, setDate] = useState("");
  const total = ALL_STEPS.length;
  const ticked = ALL_STEPS.filter((id) => done.includes(id)).length;

  return (
    <main className="pb-nav mx-auto w-full max-w-md px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <header>
        <p className="flex items-center gap-2 text-[13px] font-bold text-stone-500">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#eaedf2] text-[#3d4b63]">
            <Depart size={16} />
          </span>
          <span lang="ja">出国</span> · {t.leaving.overline}
        </p>
        <h1 className="mt-3 text-[2.1rem] leading-[1.08] font-bold tracking-[-0.02em] text-ink">{t.leaving.title}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-stone-600">{t.leaving.intro}</p>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-stone-200" aria-hidden>
            <div className="h-full rounded-full bg-ai transition-all" style={{ width: `${(ticked / total) * 100}%` }} />
          </div>
          <p className="tnum text-xs font-semibold text-stone-600">
            {fmt(t.leaving.done, { done: ticked, total })}
          </p>
        </div>
      </header>

      {/* 90-day tracker */}
      <section className="mt-6 rounded-[18px] bg-white p-5 ring-1 ring-stone-200">
        <h2 className="text-lg font-bold text-ink">{t.leaving.purchasesTitle}</h2>
        <p className="mt-0.5 text-sm text-stone-600">{t.leaving.purchasesSub}</p>
        {purchases.length ? (
          <ul className="mt-3 flex flex-col gap-2">
            {purchases.map((p) => {
              const end = deadline(p.date);
              const left = Math.ceil((end.getTime() - now) / DAY);
              const cls = left < 0 ? "bg-stone-200 text-stone-600" : left <= 7 ? "bg-shu text-white" : left <= 30 ? "bg-amber-100 text-amber-800" : "bg-stone-100 text-ink";
              return (
                <li key={p.id} className="flex items-center gap-3 rounded-2xl bg-stone-50 px-3.5 py-3">
                  <span className={`tnum flex h-12 w-14 shrink-0 flex-col items-center justify-center rounded-xl text-center leading-none font-bold ${cls}`}>
                    <span className="text-lg">{left < 0 ? "—" : left}</span>
                    <span className="mt-0.5 text-[10px] font-semibold">{left < 0 ? t.leaving.expired : t.leaving.days}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-ink">{p.shop || t.leaving.defaultShop}</span>
                    <span className="block text-xs text-stone-500">
                      {fmt(t.leaving.bought, { date: day(new Date(`${p.date}T00:00:00`)), deadline: day(end) })}
                    </span>
                  </span>
                  <button type="button" onClick={() => removePurchase(p.id)} aria-label={fmt(t.leaving.remove, { shop: p.shop || t.leaving.defaultShop })} className="flex h-8 w-8 items-center justify-center rounded-full text-stone-400 active:bg-stone-200">
                    <X size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}
        <form
          className="mt-3 grid grid-cols-[1fr_auto] gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!date) return;
            addPurchase(shop, date);
            setShop("");
            setDate("");
          }}
        >
          <input value={shop} onChange={(e) => setShop(e.target.value)} placeholder={t.leaving.shopPlaceholder} aria-label={t.leaving.shopAria} className="col-span-2 rounded-xl bg-stone-50 px-3 py-2.5 ring-1 ring-stone-200 outline-none focus:ring-2 focus:ring-ai" />
          <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} aria-label={t.leaving.dateAria} className="rounded-xl bg-stone-50 px-3 py-2.5 ring-1 ring-stone-200 outline-none focus:ring-2 focus:ring-ai" />
          <button type="submit" className="rounded-xl bg-ai px-4 font-semibold text-white active:brightness-95">
            {t.leaving.add}
          </button>
        </form>
      </section>

      {c.leaving.map((sec, i) => (
        <section key={i} className="mt-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-lg font-bold text-ink">
              <span className="mr-2 text-ai">{i + 1}</span>
              {sec.title}
            </h2>
            <span className="text-xs font-semibold text-stone-500">{sec.when}</span>
          </div>
          <ul className="mt-2.5 flex flex-col gap-2">
            {STEP_IDS[i].map((id) => {
              const s = at<{ readonly title: string; readonly body: string }>(sec.steps, id);
              if (!s) return null;
              const on = done.includes(id);
              return (
                <li key={id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => toggleDone(id)}
                    className={`flex w-full gap-3 rounded-2xl p-4 text-left ring-1 transition ${on ? "bg-stone-50 ring-stone-200" : "bg-white ring-stone-200"}`}
                  >
                    <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${on ? "bg-ink text-white" : "ring-2 ring-stone-300"}`}>
                      {on ? <Check size={14} /> : null}
                    </span>
                    <span>
                      <span className={`block font-semibold ${on ? "text-stone-500" : "text-ink"}`}>{s.title}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-stone-600">{s.body}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <section className="mt-6 flex flex-col gap-2">
        <Link href="/card/taxfree_airport" className="rounded-2xl bg-kin px-4 py-3 font-semibold text-ink ring-1 ring-amber-200">
          {t.leaving.kioskLink}
        </Link>
        <a href={MLIT} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm ring-1 ring-stone-200">
          <span>
            <span className="block font-semibold text-ink">{t.leaving.src1Title}</span>
            <span className="text-stone-500">{fmt(t.leaving.src1Sub, { date: CHECKED })}</span>
          </span>
          <External size={16} />
        </a>
        <a href={JNTO_TAX} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm ring-1 ring-stone-200">
          <span>
            <span className="block font-semibold text-ink">{t.leaving.src2Title}</span>
            <span className="text-stone-500">{fmt(t.leaving.src2Sub, { date: CHECKED })}</span>
          </span>
          <External size={16} />
        </a>
      </section>
    </main>
  );
}
