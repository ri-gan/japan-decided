"use client";

import Link from "next/link";
import { useState } from "react";
import { PHONE } from "@/lib/constants";
import { catalogById } from "@/lib/catalog";
import { SOS_PHRASES } from "@/lib/phrases";
import { speak } from "@/lib/client";
import { fmt, useT } from "@/lib/strings";
import { CallButton } from "../components/Card";
import { ArrowLeft, Expand, External, Phone, Speaker } from "../components/Icons";
import { ShowSheet } from "../components/ShowSheet";

// Static emergency screen: works without the model, without typing.
export default function SosPage() {
  const [show, setShow] = useState<number | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const { t: T, c, lang } = useT();
  const meaning = (i: number) => c.sos[i] ?? "";
  function play(ja: string) {
    const r = speak(ja);
    if (r !== "ok") {
      setNotice(T.speak[r]);
      setTimeout(() => setNotice(null), 3500);
    }
  }
  return (
    <main className="pb-nav mx-auto w-full max-w-md px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <Link href="/" className="flex items-center gap-1 text-sm font-medium text-stone-500">
        <ArrowLeft size={16} /> {T.common.back}
      </Link>
      {lang === "en" ? (
        <p lang="ja" className="mt-4 text-[13px] font-bold tracking-[0.12em] text-shu">
          緊急
        </p>
      ) : <div className="mt-4" />}
      <h1 className="mt-1 text-[2.1rem] leading-[1.08] font-bold tracking-[-0.02em] text-ink">{T.emergency}</h1>
      <p className="mt-1 text-stone-600">{T.emergencySub}</p>

      <div className="mt-5 flex flex-col gap-3">
        <CallButton kind="call_119" big />
        <CallButton kind="call_110" big />
        <a href={`tel:${PHONE.jnto_hotline}`} className="flex items-center justify-between rounded-2xl bg-ai px-5 py-4 text-white">
          <span className="flex items-center gap-3">
            <Phone size={22} />
            <span>
              <span className="block text-lg font-bold leading-none">{PHONE.jnto_hotline}</span>
              <span className="mt-1 block text-sm opacity-90">{T.sosPage.hotlineName} · {T.hotline} · {T.sosPage.notEmergency}</span>
            </span>
          </span>
        </a>
      </div>

      {notice ? (
        <p role="status" className="mt-4 rounded-xl bg-ink px-4 py-2.5 text-center text-sm text-white">
          {notice}
        </p>
      ) : null}

      <section className="mt-8">
        <h2 className="text-xs font-bold tracking-wider text-stone-500 uppercase">{T.showNearby}</h2>
        <ul className="mt-3 divide-y divide-amber-200/70 overflow-hidden rounded-[18px] bg-kin ring-1 ring-amber-200/70">
          {SOS_PHRASES.map((p, i) => (
            <li key={p.ja} className="flex items-center gap-2 py-1 pr-2">
              <button type="button" onClick={() => setShow(i)} className="min-w-0 flex-1 px-4 py-2.5 text-left active:bg-amber-100/60" aria-label={fmt(T.sosPage.showFullAria, { meaning: meaning(i) })}>
                <span lang="ja" className="block text-[1.15rem] leading-snug font-bold text-ink">
                  {p.ja}
                </span>
                {lang === "ja" ? null : <span className="mt-0.5 block text-[13px] text-stone-600">{meaning(i)}</span>}
              </button>
              <button type="button" onClick={() => play(p.ja)} aria-label={`${T.play}: ${meaning(i)}`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink ring-1 ring-amber-200 active:bg-amber-50">
                <Speaker size={17} />
              </button>
              <button type="button" onClick={() => setShow(i)} aria-label={`${T.fullScreen}: ${meaning(i)}`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white active:bg-black">
                <Expand size={16} />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-stone-500">{T.sosPage.tapHint}</p>
      </section>

      <a
        href={catalogById.get("safety_tips")?.url ?? "#"}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 flex items-center justify-between rounded-2xl bg-white px-5 py-4 ring-1 ring-stone-200"
      >
        <span>
          <span className="block font-semibold text-ink">{T.sosPage.quakeTitle}</span>
          <span className="block text-sm text-stone-500">{T.sosPage.quakeSub}</span>
        </span>
        <External size={18} />
      </a>

      {show !== null ? <ShowSheet ja={SOS_PHRASES[show].ja} meaning={lang === "ja" ? undefined : meaning(show)} context={T.emergency} onClose={() => setShow(null)} /> : null}
    </main>
  );
}
