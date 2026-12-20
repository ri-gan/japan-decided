"use client";

import Link from "next/link";
import { useState } from "react";
import { PHONE } from "@/lib/constants";
import { catalogById } from "@/lib/catalog";
import { SOS_PHRASES } from "@/lib/phrases";
import { speak } from "@/lib/client";
import { CallButton } from "../components/Card";
import { ArrowLeft, Expand, External, Phone, Speaker } from "../components/Icons";
import { ShowSheet } from "../components/ShowSheet";

// Static emergency screen: works without the model, without typing.
export default function SosPage() {
  const [show, setShow] = useState<number | null>(null);
  return (
    <main className="pb-nav mx-auto w-full max-w-md px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <Link href="/" className="flex items-center gap-1 text-sm font-medium text-stone-500">
        <ArrowLeft size={16} /> Back
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink">Emergency</h1>
      <p className="mt-1 text-stone-600">Free from any phone, 24 hours.</p>

      <div className="mt-5 flex flex-col gap-3">
        <CallButton kind="call_119" big />
        <CallButton kind="call_110" big />
        <a href={`tel:${PHONE.jnto_hotline}`} className="flex items-center justify-between rounded-2xl bg-ai px-5 py-4 text-white">
          <span className="flex items-center gap-3">
            <Phone size={22} />
            <span>
              <span className="block text-lg font-bold leading-none">{PHONE.jnto_hotline}</span>
              <span className="mt-1 block text-sm opacity-90">Japan Visitor Hotline · English · not an emergency line</span>
            </span>
          </span>
        </a>
      </div>

      <section className="mt-8">
        <h2 className="text-xs font-bold tracking-wider text-stone-500 uppercase">Show people nearby</h2>
        <ul className="mt-3 flex flex-col gap-2">
          {SOS_PHRASES.map((p, i) => (
            <li key={p.ja} className="rounded-2xl bg-kin p-4">
              <p lang="ja" className="text-xl leading-snug font-semibold text-ink">
                {p.ja}
              </p>
              <p className="mt-1 text-sm text-stone-600">{p.en}</p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => setShow(i)} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-ink py-2 text-sm font-semibold text-white">
                  <Expand size={16} /> Full screen
                </button>
                <button type="button" onClick={() => speak(p.ja)} className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold ring-1 ring-amber-200">
                  <Speaker size={16} /> Play
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <a
        href={catalogById.get("safety_tips")?.url ?? "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 flex items-center justify-between rounded-2xl bg-white px-5 py-4 ring-1 ring-stone-200"
      >
        <span>
          <span className="block font-semibold text-ink">Earthquake, tsunami, typhoon</span>
          <span className="block text-sm text-stone-500">Official alerts: Safety tips (Japan Tourism Agency)</span>
        </span>
        <External size={18} />
      </a>

      {show !== null ? <ShowSheet ja={SOS_PHRASES[show].ja} en={SOS_PHRASES[show].en} context="Emergency" onClose={() => setShow(null)} /> : null}
    </main>
  );
}
