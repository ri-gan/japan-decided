"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/client";
import { ALLERGENS, buildAllergy, buildDiet, buildTaxi, type Built } from "@/lib/phrases";
import { at, fmt, useT } from "@/lib/strings";
import { ShowSheet } from "../components/ShowSheet";
import { ArrowRight, Expand } from "../components/Icons";

// Things a traveller shows again and again: where they sleep, what they can't eat.
// Filled once, stored only on this phone, reused by the taxi, allergy and diet cards.
export function MyCards() {
  const { profile, setProfile } = useStore();
  const { t, c, lang } = useT();
  const [hotel, setHotel] = useState<string | null>(null);
  const [showing, setShowing] = useState<(Built & { context: string }) | null>(null);
  const hotelValue = hotel ?? profile.hotel;

  const allergy = buildAllergy(profile.allergies, profile.severe, c);
  const diet = profile.diet ? buildDiet(profile.diet, c) : null;
  const taxi = buildTaxi(profile.hotel, c);

  const rows: { key: string; label: string; summary: string; built: Built | null; edit: string }[] = [
    {
      key: "allergy",
      label: t.myCards.allergies,
      summary: profile.allergies.length ? ALLERGENS.filter((a) => profile.allergies.includes(a.id)).map((a) => c.allergens[a.id]).join(c.phrase.listSeparator) + (profile.severe ? ` · ${t.myCards.severe}` : "") : t.myCards.noneSet,
      built: allergy,
      edit: "/card/allergy",
    },
    { key: "diet", label: t.myCards.diet, summary: (profile.diet ? at<{ readonly label: string }>(c.diets, profile.diet)?.label : undefined) ?? t.myCards.noneSet, built: diet, edit: "/card/diet" },
  ];

  return (
    <section className="mt-5 overflow-hidden rounded-[22px] bg-white ring-1 ring-stone-200" aria-labelledby="mycards">
      <div className="border-b border-stone-100 px-4 pt-4 pb-3">
        <h2 id="mycards" className="text-[17px] font-bold text-ink">{t.myCards.title}</h2>
        <p className="mt-0.5 text-[13px] text-stone-500">{t.myCards.sub}</p>
      </div>

      <div className="border-b border-stone-100 px-4 py-3.5">
        <label htmlFor="my-hotel" className="text-[13px] font-semibold text-ink">
          {t.myCards.hotel} <span className="font-normal text-stone-500">· {t.myCards.hotelHint}</span>
        </label>
        <div className="mt-2 flex gap-2">
          <input
            id="my-hotel"
            value={hotelValue}
            onChange={(e) => setHotel(e.target.value)}
            onBlur={() => {
              if (hotel !== null) setProfile({ hotel: hotel.trim() });
              setHotel(null);
            }}
            placeholder={fmt(t.common.addressExample, { example: "東京都台東区浅草2-3-1" })}
            className="min-w-0 flex-1 rounded-xl bg-stone-50 px-3 py-2.5 text-base ring-1 ring-stone-200 outline-none focus:ring-2 focus:ring-ai"
          />
          <button
            type="button"
            disabled={!taxi}
            onClick={() => taxi && setShowing({ ...taxi, context: t.myCards.taxiContext })}
            className="flex shrink-0 items-center gap-1.5 rounded-xl bg-ink px-3.5 text-sm font-semibold text-white disabled:bg-stone-200 disabled:text-stone-500"
          >
            <Expand size={15} /> {t.myCards.taxi}
          </button>
        </div>
      </div>

      {rows.map((r) => (
        <div key={r.key} className="flex items-center gap-3 border-b border-stone-100 px-4 py-3.5 last:border-b-0">
          <Link href={r.edit} className="min-w-0 flex-1">
            <span className="block text-[13px] font-semibold text-ink">{r.label}</span>
            <span className={`block truncate text-[14px] ${r.built ? "text-stone-700 capitalize" : "text-stone-500"}`}>{r.summary}</span>
          </Link>
          {r.built ? (
            <button type="button" onClick={() => setShowing({ ...r.built!, context: r.label })} className="flex shrink-0 items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-sm font-semibold text-white">
              <Expand size={15} /> {t.myCards.show}
            </button>
          ) : (
            <Link href={r.edit} className="flex shrink-0 items-center gap-1 rounded-xl px-3 py-2 text-sm font-semibold text-ai ring-1 ring-stone-200">
              {t.myCards.set} <ArrowRight size={13} />
            </Link>
          )}
        </div>
      ))}

      {showing ? <ShowSheet ja={showing.ja} meaning={lang === "ja" ? undefined : showing.meaning} big={showing.big} context={showing.context} onClose={() => setShowing(null)} /> : null}
    </section>
  );
}
