"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/client";
import { ALLERGENS, DIETS, buildAllergy, buildDiet, buildTaxi, SHOW_EN, type Built } from "@/lib/phrases";
import { ShowSheet } from "../components/ShowSheet";
import { ArrowRight, Expand } from "../components/Icons";

// Things a traveller shows again and again: where they sleep, what they can't eat.
// Filled once, stored only on this phone, reused by the taxi, allergy and diet cards.
export function MyCards() {
  const { profile, setProfile } = useStore();
  const [hotel, setHotel] = useState<string | null>(null);
  const [showing, setShowing] = useState<(Built & { context: string }) | null>(null);
  const hotelValue = hotel ?? profile.hotel;

  const allergy = buildAllergy(profile.allergies, profile.severe);
  const diet = profile.diet ? buildDiet(profile.diet) : null;
  const taxi = buildTaxi(profile.hotel);

  const rows: { key: string; label: string; summary: string; built: Built | null; edit: string }[] = [
    {
      key: "allergy",
      label: "Allergies",
      summary: profile.allergies.length ? ALLERGENS.filter((a) => profile.allergies.includes(a.id)).map((a) => a.en).join(", ") + (profile.severe ? " · severe" : "") : "None set",
      built: allergy,
      edit: "/card/allergy",
    },
    { key: "diet", label: "Diet", summary: profile.diet ? DIETS.find((d) => d.id === profile.diet)!.id : "None set", built: diet, edit: "/card/diet" },
  ];

  return (
    <section className="mt-5 overflow-hidden rounded-[22px] bg-white ring-1 ring-stone-200" aria-labelledby="mycards">
      <div className="border-b border-stone-100 px-4 pt-4 pb-3">
        <h2 id="mycards" className="text-[17px] font-bold text-ink">My cards</h2>
        <p className="mt-0.5 text-[13px] text-stone-500">Fill in once. Used on the taxi, allergy and diet cards.</p>
      </div>

      <div className="border-b border-stone-100 px-4 py-3.5">
        <label htmlFor="my-hotel" className="text-[13px] font-semibold text-ink">
          My hotel <span className="font-normal text-stone-500">· name or address, Japanese works best</span>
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
            placeholder="e.g. 東京都台東区浅草2-3-1"
            className="min-w-0 flex-1 rounded-xl bg-stone-50 px-3 py-2.5 text-base ring-1 ring-stone-200 outline-none focus:ring-2 focus:ring-ai"
          />
          <button
            type="button"
            disabled={!taxi}
            onClick={() => taxi && setShowing({ ...taxi, context: "Taxi to my hotel" })}
            className="flex shrink-0 items-center gap-1.5 rounded-xl bg-ink px-3.5 text-sm font-semibold text-white disabled:bg-stone-200 disabled:text-stone-500"
          >
            <Expand size={15} /> Taxi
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
              <Expand size={15} /> Show
            </button>
          ) : (
            <Link href={r.edit} className="flex shrink-0 items-center gap-1 rounded-xl px-3 py-2 text-sm font-semibold text-ai ring-1 ring-stone-200">
              Set <ArrowRight size={13} />
            </Link>
          )}
        </div>
      ))}

      {showing ? <ShowSheet ja={showing.ja} en={showing.en ?? SHOW_EN.taxi} big={showing.big} context={showing.context} onClose={() => setShowing(null)} /> : null}
    </section>
  );
}
