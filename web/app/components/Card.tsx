"use client";

import Link from "next/link";
import { useState } from "react";
import type { CatalogItem, Engine, Urgency } from "@/lib/types";
import { CATEGORY_LABEL, CONSTRAINT_LABEL, PHONE, URGENCY_LABEL } from "@/lib/constants";
import { SHOW_EN } from "@/lib/phrases";
import { speak, useStore } from "@/lib/client";
import { Bookmark, CATEGORY_ICON, Expand, External, Phone, Share, Speaker } from "./Icons";
import { ShowSheet } from "./ShowSheet";

const KIND = {
  use: { label: "Use this", cls: "bg-ai-soft text-ai" },
  show: { label: "Show this", cls: "bg-amber-100 text-amber-800" },
  call: { label: "Call now", cls: "bg-shu text-white" },
} as const;

const URGENCY_CLS: Record<Urgency, string> = {
  low: "bg-stone-100 text-stone-600",
  medium: "bg-amber-50 text-amber-800 ring-1 ring-amber-200",
  high: "bg-orange-100 text-orange-800 ring-1 ring-orange-200",
  emergency: "bg-shu text-white",
};

export function CallButton({ kind, big }: { kind: "call_119" | "call_110"; big?: boolean }) {
  const num = kind === "call_119" ? PHONE.ambulance_fire : PHONE.police;
  const what = kind === "call_119" ? "Ambulance · Fire" : "Police";
  return (
    <a
      href={`tel:${num}`}
      className={`flex w-full items-center justify-between rounded-2xl bg-shu px-5 text-white shadow-md shadow-shu/25 active:brightness-95 ${big ? "py-6" : "py-4"}`}
    >
      <span className="flex items-center gap-3">
        <Phone size={big ? 28 : 22} />
        <span className="text-left">
          <span className={`block font-bold leading-none ${big ? "text-4xl" : "text-2xl"}`}>{num}</span>
          <span className="mt-1 block text-sm opacity-90">{what}</span>
        </span>
      </span>
      <span className="text-sm font-semibold">Call</span>
    </a>
  );
}

export type CardMeta = { urgency?: Urgency; constraints?: string[]; engine?: Engine | null; ms?: number };

const ENGINE_LABEL: Record<Engine, string> = {
  model: "Adaption-trained model",
  replay: "Recorded model answer",
  matcher: "Demo matcher · not AI",
};

export function Card({ item, say, meta, onNotThis }: { item: CatalogItem; say?: string; meta?: CardMeta; onNotThis?: () => void }) {
  const [showing, setShowing] = useState(false);
  const [shared, setShared] = useState(false);
  const { saved, toggleSaved } = useStore();
  const isSaved = saved.includes(item.id);
  const isCall = item.card === "call";
  const callKind = item.id === "call_110" ? "call_110" : "call_119";
  const Icon = CATEGORY_ICON[item.category] ?? CATEGORY_ICON.none;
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
    <article className="rise overflow-hidden rounded-[28px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_-12px_rgb(0_0_0/0.12)] ring-1 ring-stone-200/70">
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase ${KIND[item.card].cls}`}>{KIND[item.card].label}</span>
            <span className="flex items-center gap-1 text-xs text-stone-500">
              <Icon size={14} /> {CATEGORY_LABEL[item.category]}
            </span>
          </div>
          {!isCall ? (
            <div className="flex gap-1">
              <button type="button" onClick={share} aria-label="Share this card" className="flex h-9 w-9 items-center justify-center rounded-full text-stone-500 hover:bg-stone-100">
                {shared ? <span className="text-[10px] font-semibold">Copied</span> : <Share size={18} />}
              </button>
              <button
                type="button"
                onClick={() => toggleSaved(item.id)}
                aria-label={isSaved ? "Remove from saved" : "Save this card"}
                aria-pressed={isSaved}
                className={`flex h-9 w-9 items-center justify-center rounded-full hover:bg-stone-100 ${isSaved ? "text-ai" : "text-stone-500"}`}
              >
                <Bookmark size={18} filled={isSaved} />
              </button>
            </div>
          ) : null}
        </div>

        <h2 className="mt-3 text-[1.6rem] leading-tight font-semibold tracking-tight text-ink">{item.title}</h2>
        {say ? <p className="mt-2 text-[15px] text-stone-700">{say}</p> : null}

        <div className="mt-4 flex gap-3 rounded-2xl bg-stone-50 p-4">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">1</span>
          <p className="text-[15px] leading-relaxed text-ink">{item.first_step}</p>
        </div>

        {meta && (meta.urgency || meta.constraints?.length) ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {meta.urgency ? <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${URGENCY_CLS[meta.urgency]}`}>{URGENCY_LABEL[meta.urgency]}</span> : null}
            {meta.constraints?.map((c) => (
              <span key={c} className="rounded-full bg-ai-soft px-2.5 py-1 text-xs font-medium text-ai">
                {CONSTRAINT_LABEL[c] ?? c}
              </span>
            ))}
          </div>
        ) : null}

        {item.show_ja ? (
          <div className="mt-4 rounded-2xl bg-kin p-4">
            <p className="text-[11px] font-bold tracking-wider text-amber-800 uppercase">Show staff</p>
            <p lang="ja" className="mt-1.5 text-xl leading-snug font-semibold text-ink">
              {item.show_ja}
            </p>
            {en ? <p className="mt-1 text-sm text-stone-600">{en}</p> : null}
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => setShowing(true)} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-ink py-2.5 text-sm font-semibold text-white active:bg-black">
                <Expand size={17} /> Full screen
              </button>
              <button type="button" onClick={() => speak(item.show_ja!)} className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ink ring-1 ring-amber-200 active:bg-amber-50">
                <Speaker size={17} /> Play
              </button>
            </div>
          </div>
        ) : null}

        <div className="mt-5">
          {isCall ? (
            <CallButton kind={callKind} />
          ) : item.id === "hotline" || item.id === "fallback" ? (
            <a href={`tel:${PHONE.jnto_hotline}`} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ai px-5 py-4 font-semibold text-white active:brightness-95">
              <Phone size={18} /> Call {PHONE.jnto_hotline} · 24h, English
            </a>
          ) : item.url ? (
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-ai px-5 py-4 font-semibold text-white active:brightness-95">
              Open {item.source} <External size={17} />
            </a>
          ) : null}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-stone-100 bg-stone-50/60 px-5 py-3 text-xs text-stone-500">
        <span className="flex min-w-0 items-center gap-1.5">
          {isCall ? (
            "Number fixed in code, shown without waiting for AI"
          ) : (
            <>
              <span className="truncate">
                {item.source === "none" ? "Written by us" : `Source: ${item.source}`} · checked {item.checked_at}
              </span>
            </>
          )}
        </span>
        {onNotThis ? (
          <button type="button" onClick={onNotThis} className="shrink-0 font-semibold text-stone-700 underline underline-offset-2">
            Not this
          </button>
        ) : (
          <Link href={`/card/${item.id}`} className="shrink-0 font-semibold text-stone-700 underline underline-offset-2">
            Link
          </Link>
        )}
      </div>

      {meta?.engine ? (
        <div className={`px-5 py-2 text-[11px] ${meta.engine === "model" ? "bg-ai text-white" : "bg-stone-200 text-stone-700"}`}>
          {ENGINE_LABEL[meta.engine]}
          {typeof meta.ms === "number" ? ` · ${(meta.ms / 1000).toFixed(2)} s` : ""}
        </div>
      ) : null}

      {showing && item.show_ja ? <ShowSheet ja={item.show_ja} en={en} context={item.title} onClose={() => setShowing(false)} /> : null}
    </article>
  );
}

export function ItemRow({ item, onClick }: { item: CatalogItem; onClick?: () => void }) {
  const Icon = CATEGORY_ICON[item.category] ?? CATEGORY_ICON.none;
  const inner = (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-stone-100 text-stone-700">
        <Icon size={18} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium text-ink">{item.title}</span>
        <span className="block truncate text-xs text-stone-500">{item.first_step}</span>
      </span>
      {item.card === "show" ? <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">JP</span> : null}
    </>
  );
  const cls = "flex w-full items-center gap-3 px-4 py-3 text-left active:bg-stone-50";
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
