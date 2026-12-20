"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useStore } from "@/lib/client";
import { Check, Depart, External, X } from "../components/Icons";

// "Leaving Japan" checklist. Every line is taken from the official pages linked at the bottom
// (Japan Tourism Agency tax-free page, JNTO departure-tax page), checked 2026-12-20.
const MLIT = "https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html";
const JNTO_TAX = "https://www.japan.travel/en/plan/international-tourist-tax/";

type Step = { id: string; title: string; body: string };
const SECTIONS: { title: string; when: string; steps: Step[] }[] = [
  {
    title: "While you shop",
    when: "Purchases from 1 Nov 2026",
    steps: [
      { id: "pay", title: "You pay the tax in the shop now", body: "Tax-free shops charge the full price. You get the tax back later, from the shop, after customs checks your goods." },
      { id: "min", title: "5,000 yen or more, excluding tax", body: "Per shop, per day. Keep every receipt." },
      { id: "carry", title: "Keep goods and receipts in your carry-on", body: "You must show all the goods on a receipt at the airport. Checked bags can't be taken back out." },
      { id: "use", title: "Don't open or eat consumables yet", body: "Food, drinks, cosmetics and medicine used before the customs check are not refunded. Tell the customs counter." },
    ],
  },
  {
    title: "At the airport",
    when: "Within 90 days of purchase",
    steps: [
      { id: "kiosk", title: "Tax-free kiosk before baggage check-in", body: "Scan your passport with all your purchases in hand. Go there before you check in your bags." },
      { id: "result", title: "Green = done. Red = customs counter", body: "If the screen shows red, take your goods and receipts to the customs counter." },
      { id: "vjw", title: "Or do it online with Visit Japan Web", body: "At Narita, Haneda, Kansai, Chubu, Fukuoka, New Chitose and Naha, before security." },
      { id: "transfer", title: "Flying domestic first?", body: "Do the customs check at the airport you finally leave Japan from." },
      { id: "time", title: "Allow extra time", body: "Queues can be long and a missed flight is not compensated." },
    ],
  },
  {
    title: "After customs",
    when: "Before and after you fly",
    steps: [
      { id: "refund", title: "The shop sends your refund", body: "Customs passes the record to the shop. If the refund doesn't arrive, contact the tax-free shop, not the airport." },
      { id: "deptax", title: "Departure tax: 3,000 yen", body: "Since 1 July 2026, charged each time you leave Japan." },
      { id: "yen", title: "Use up leftover coins", body: "Spend them at the airport before you fly." },
    ],
  },
];

const DAY = 86_400_000;
function deadline(date: string) {
  const d = new Date(`${date}T00:00:00`);
  return new Date(d.getTime() + 90 * DAY);
}
// Today's local midnight as a stable per-day snapshot (keeps render pure).
const today = () => new Date(new Date().toDateString()).getTime();
const noop = () => () => {};

const fmt = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function LeavingPage() {
  const { purchases, done, addPurchase, removePurchase, toggleDone } = useStore();
  const now = useSyncExternalStore(noop, today, () => 0);
  const [shop, setShop] = useState("");
  const [date, setDate] = useState("");
  const total = SECTIONS.reduce((n, s) => n + s.steps.length, 0);
  const ticked = SECTIONS.flatMap((s) => s.steps).filter((s) => done.includes(s.id)).length;

  return (
    <main className="pb-nav mx-auto w-full max-w-md px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <header>
        <p className="flex items-center gap-2 text-[13px] font-bold text-stone-500">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#eaedf2] text-[#3d4b63]">
            <Depart size={16} />
          </span>
          <span lang="ja">出国</span> · Departure
        </p>
        <h1 className="mt-3 text-[2.1rem] leading-[1.08] font-bold tracking-[-0.02em] text-ink">Leaving Japan</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-stone-600">Tax-free refund rules changed on 1 Nov 2026. Tick each step so nothing is lost at the airport.</p>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-stone-200" aria-hidden>
            <div className="h-full rounded-full bg-ai transition-all" style={{ width: `${(ticked / total) * 100}%` }} />
          </div>
          <p className="tnum text-xs font-semibold text-stone-600">
            {ticked} / {total} done
          </p>
        </div>
      </header>

      {/* 90-day tracker */}
      <section className="mt-6 rounded-[18px] bg-white p-5 ring-1 ring-stone-200">
        <h2 className="text-lg font-bold text-ink">Your tax-free purchases</h2>
        <p className="mt-0.5 text-sm text-stone-600">Customs must see them within 90 days. Saved on this phone only.</p>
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
                    <span className="mt-0.5 text-[10px] font-semibold">{left < 0 ? "expired" : "days"}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-ink">{p.shop}</span>
                    <span className="block text-xs text-stone-500">
                      Bought {fmt(new Date(`${p.date}T00:00:00`))} · customs by {fmt(end)}
                    </span>
                  </span>
                  <button type="button" onClick={() => removePurchase(p.id)} aria-label={`Remove ${p.shop}`} className="flex h-8 w-8 items-center justify-center rounded-full text-stone-400 active:bg-stone-200">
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
          <input value={shop} onChange={(e) => setShop(e.target.value)} placeholder="Shop (e.g. Don Quijote Shibuya)" aria-label="Shop name" className="col-span-2 rounded-xl bg-stone-50 px-3 py-2.5 ring-1 ring-stone-200 outline-none focus:ring-2 focus:ring-ai" />
          <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} aria-label="Purchase date" className="rounded-xl bg-stone-50 px-3 py-2.5 ring-1 ring-stone-200 outline-none focus:ring-2 focus:ring-ai" />
          <button type="submit" className="rounded-xl bg-ai px-4 font-semibold text-white active:brightness-95">
            Add
          </button>
        </form>
      </section>

      {SECTIONS.map((sec, i) => (
        <section key={sec.title} className="mt-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-lg font-bold text-ink">
              <span className="mr-2 text-ai">{i + 1}</span>
              {sec.title}
            </h2>
            <span className="text-xs font-semibold text-stone-500">{sec.when}</span>
          </div>
          <ul className="mt-2.5 flex flex-col gap-2">
            {sec.steps.map((s) => {
              const on = done.includes(s.id);
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => toggleDone(s.id)}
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
          Can&apos;t find the kiosk? Show staff in Japanese →
        </Link>
        <a href={MLIT} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm ring-1 ring-stone-200">
          <span>
            <span className="block font-semibold text-ink">Japan Tourism Agency · Tax-free</span>
            <span className="text-stone-500">Source for steps 1–2 · checked 2026-12-20</span>
          </span>
          <External size={16} />
        </a>
        <a href={JNTO_TAX} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm ring-1 ring-stone-200">
          <span>
            <span className="block font-semibold text-ink">JNTO · International tourist tax</span>
            <span className="text-stone-500">Source for the departure tax · checked 2026-12-20</span>
          </span>
          <External size={16} />
        </a>
      </section>
    </main>
  );
}
