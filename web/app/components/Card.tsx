"use client";

import Link from "next/link";
import { useState } from "react";
import type { CatalogItem, Engine, Urgency } from "@/lib/types";
import { CATEGORY_LABEL, CONSTRAINT_LABEL, PHONE, URGENCY_LABEL } from "@/lib/constants";
import { SHOW_EN } from "@/lib/phrases";
import { hue } from "@/lib/theme";
import { speak, useStore } from "@/lib/client";
import { ArrowRight, Bookmark, CATEGORY_ICON, Expand, External, Phone, Share, Sparkle, Speaker } from "./Icons";
import { ShowSheet } from "./ShowSheet";

const KIND = { use: "Use this", show: "Show this", call: "Call now" } as const;

const URGENCY_CLS: Record<Urgency, string> = {
  low: "bg-stone-100 text-stone-600",
  medium: "bg-amber-100 text-amber-800",
  high: "bg-orange-100 text-orange-800",
  emergency: "bg-shu text-white",
};
const URGENCY_DOT: Record<Urgency, string> = { low: "bg-stone-400", medium: "bg-amber-500", high: "bg-orange-500", emergency: "bg-white" };

export function CallButton({ kind, big }: { kind: "call_119" | "call_110"; big?: boolean }) {
  const num = kind === "call_119" ? PHONE.ambulance_fire : PHONE.police;
  const what = kind === "call_119" ? "Ambulance · Fire" : "Police";
  return (
    <a
      href={`tel:${num}`}
      className={`group flex w-full items-center gap-4 rounded-2xl bg-gradient-to-br from-[#e44a33] to-shu px-5 text-white shadow-lg shadow-shu/25 active:brightness-95 ${big ? "py-5" : "py-4"}`}
    >
      <span className={`flex shrink-0 items-center justify-center rounded-full bg-white/20 ${big ? "h-14 w-14" : "h-11 w-11"}`}>
        <Phone size={big ? 26 : 20} />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className={`tnum block leading-none font-bold tracking-tight ${big ? "text-[2.6rem]" : "text-3xl"}`}>{num}</span>
        <span className="mt-1.5 block text-sm font-medium opacity-90">{what}</span>
      </span>
      <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-shu">Call</span>
    </a>
  );
}

export type CardMeta = { urgency?: Urgency; constraints?: string[]; engine?: Engine | null; ms?: number };

const ENGINE_LABEL: Record<Engine, string> = {
  model: "Answered by the Adaption-trained model",
  replay: "Recorded answer of the trained model",
  matcher: "Demo matcher · not AI",
};

function Overline({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[11px] font-bold tracking-[0.08em] uppercase ${className}`}>{children}</p>;
}

export function Card({ item, say, meta, onNotThis }: { item: CatalogItem; say?: string; meta?: CardMeta; onNotThis?: () => void }) {
  const [showing, setShowing] = useState(false);
  const [shared, setShared] = useState(false);
  const { saved, toggleSaved } = useStore();
  const isSaved = saved.includes(item.id);
  const isCall = item.card === "call";
  const callKind = item.id === "call_110" ? "call_110" : "call_119";
  const Icon = CATEGORY_ICON[item.category] ?? CATEGORY_ICON.none;
  const h = hue(item.category);
  const en = SHOW_EN[item.id];

  async function share() {
    const url = `${location.origin}/card/${item.id}`;
    try {
      if (navigator.share) await navigator.share({ title: item.title, text: item.first_step, url });
      else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 1500);
      }
    } catch {}
  }

  return (
    <article className="rise overflow-hidden rounded-[28px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-14px_rgb(0_0_0/0.16)] ring-1 ring-stone-200/70">
      {/* Header band in the topic's colour */}
      <header className={`bg-gradient-to-b ${h.band} px-5 pt-5 pb-5`}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-sm ${h.chip}`}>
              <Icon size={22} />
            </span>
            <div>
              <Overline className={h.ink}>{CATEGORY_LABEL[item.category]}</Overline>
              <p className="mt-0.5 text-xs font-medium text-stone-500">{KIND[item.card]}</p>
            </div>
          </div>
          {!isCall ? (
            <div className="flex gap-1.5">
              <button type="button" onClick={share} aria-label="Share this card" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-stone-600 shadow-sm active:bg-white">
                {shared ? <span className="text-[9px] font-bold">Copied</span> : <Share size={17} />}
              </button>
              <button
                type="button"
                onClick={() => toggleSaved(item.id)}
                aria-label={isSaved ? "Remove from saved" : "Save this card"}
                aria-pressed={isSaved}
                className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm ${isSaved ? `${h.chip}` : "bg-white/80 text-stone-600 active:bg-white"}`}
              >
                <Bookmark size={17} filled={isSaved} />
              </button>
            </div>
          ) : null}
        </div>
        <h2 className="mt-4 text-[1.7rem] leading-[1.15] font-bold tracking-tight text-balance text-ink">{item.title}</h2>
        {meta && (meta.urgency || meta.constraints?.length) ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {meta.urgency ? (
              <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${URGENCY_CLS[meta.urgency]}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${URGENCY_DOT[meta.urgency]}`} />
                {URGENCY_LABEL[meta.urgency]}
              </span>
            ) : null}
            {meta.constraints?.map((c) => (
              <span key={c} className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-stone-700 ring-1 ring-stone-200">
                {CONSTRAINT_LABEL[c] ?? c}
              </span>
            ))}
          </div>
        ) : null}
      </header>

      <div className="px-5 pt-4 pb-5">
        {say ? (
          <p className="flex gap-2.5 text-[16px] leading-relaxed text-stone-700">
            <Sparkle size={18} className={`mt-1 shrink-0 ${h.ink}`} />
            <span>{say}</span>
          </p>
        ) : null}

        <div className={say ? "mt-5" : ""}>
          <Overline className="text-stone-400">What to do</Overline>
          <div className="mt-2 flex gap-3">
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${h.chip}`}>1</span>
            <p className="pt-0.5 text-[16px] leading-relaxed font-medium text-ink">{item.first_step}</p>
          </div>
        </div>

        {item.show_ja ? (
          <div className="mt-5 overflow-hidden rounded-2xl bg-kin ring-1 ring-amber-200/70">
            <div className="flex items-center justify-between px-4 pt-3.5">
              <Overline className="text-amber-800">Show staff · 日本語</Overline>
            </div>
            <p lang="ja" className="px-4 pt-2 text-[1.35rem] leading-[1.55] font-bold text-ink">
              {item.show_ja}
            </p>
            {en ? <p className="px-4 pt-1.5 text-sm leading-relaxed text-stone-600">{en}</p> : null}
            <div className="mt-3.5 grid grid-cols-[1fr_auto] gap-2 border-t border-amber-200/70 bg-amber-50/60 p-2.5">
              <button type="button" onClick={() => setShowing(true)} className="flex items-center justify-center gap-2 rounded-xl bg-ink py-2.5 text-sm font-semibold text-white active:bg-black">
                <Expand size={17} /> Show full screen
              </button>
              <button type="button" onClick={() => speak(item.show_ja!)} className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ink ring-1 ring-amber-200 active:bg-amber-50" aria-label="Play the Japanese aloud">
                <Speaker size={17} /> Play
              </button>
            </div>
          </div>
        ) : null}

        <div className="mt-5">
          {isCall ? (
            <CallButton kind={callKind} />
          ) : item.id === "hotline" || item.id === "fallback" ? (
            <a href={`tel:${PHONE.jnto_hotline}`} className={`flex w-full items-center justify-between rounded-2xl ${h.cta} px-5 py-4 font-semibold text-white shadow-md active:brightness-95`}>
              <span className="flex items-center gap-2.5">
                <Phone size={18} /> <span className="tnum">{PHONE.jnto_hotline}</span>
              </span>
              <span className="text-sm opacity-90">24h · English</span>
            </a>
          ) : item.url ? (
            <a href={item.url} target="_blank" rel="noopener noreferrer" className={`flex w-full items-center justify-between gap-3 rounded-2xl ${h.cta} px-5 py-4 text-white shadow-md active:brightness-95`}>
              <span className="min-w-0">
                <span className="block text-[11px] font-semibold tracking-wide uppercase opacity-80">Open official site</span>
                <span className="block truncate font-semibold">{item.source}</span>
              </span>
              <External size={18} className="shrink-0" />
            </a>
          ) : null}
        </div>
      </div>

      <footer className="flex items-center justify-between gap-3 border-t border-stone-100 px-5 py-3 text-xs text-stone-500">
        <span className="min-w-0 truncate">
          {isCall ? "Number fixed in code · shown without waiting for AI" : `${item.source === "none" ? "Written by us" : item.source} · checked ${item.checked_at}`}
        </span>
        {onNotThis ? (
          <button type="button" onClick={onNotThis} className="shrink-0 rounded-full bg-stone-100 px-3 py-1.5 font-semibold text-stone-700 active:bg-stone-200">
            Not this?
          </button>
        ) : (
          <Link href={`/card/${item.id}`} className="flex shrink-0 items-center gap-1 font-semibold text-stone-700">
            Open <ArrowRight size={13} />
          </Link>
        )}
      </footer>

      {meta?.engine ? (
        <div className={`flex items-center justify-between px-5 py-2 text-[11px] font-medium ${meta.engine === "model" ? "bg-ai text-white" : "bg-stone-100 text-stone-600"}`}>
          <span>{ENGINE_LABEL[meta.engine]}</span>
          {typeof meta.ms === "number" ? <span className="tnum">{(meta.ms / 1000).toFixed(2)} s</span> : null}
        </div>
      ) : null}

      {showing && item.show_ja ? <ShowSheet ja={item.show_ja} en={en} context={item.title} onClose={() => setShowing(false)} /> : null}
    </article>
  );
}

export function ItemRow({ item, onClick }: { item: CatalogItem; onClick?: () => void }) {
  const Icon = CATEGORY_ICON[item.category] ?? CATEGORY_ICON.none;
  const h = hue(item.category);
  const inner = (
    <>
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${h.tint} ${h.ink}`}>
        <Icon size={19} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 block text-[15px] leading-snug font-semibold text-ink">{item.title}</span>
        <span className="mt-0.5 block truncate text-[13px] text-stone-500">{item.first_step}</span>
      </span>
      {item.show_ja ? (
        <span lang="ja" className="shrink-0 rounded-md bg-kin px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
          日本語
        </span>
      ) : null}
      <ArrowRight size={15} className="shrink-0 text-stone-300" />
    </>
  );
  const cls = "flex w-full items-center gap-3 px-4 py-3 text-left transition active:bg-stone-50";
  return onClick ? (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  ) : (
    <Link href={`/card/${item.id}`} className={cls}>
      {inner}
    </Link>
  );
}
