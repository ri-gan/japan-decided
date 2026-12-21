"use client";

import Link from "next/link";
import { useState } from "react";
import type { CatalogItem, Engine, Urgency } from "@/lib/types";
import { PHONE } from "@/lib/constants";
import { ALLERGENS, DIETS, NO_MED, buildAllergy, buildAsk, buildDiet, buildLost, buildMedical, buildTaxi, type LostPick, type MedPick } from "@/lib/phrases";
import { AskBuilder, LostBuilder, MedicalBuilder } from "./FormBuilders";
import { hue } from "@/lib/theme";
import { catalogById } from "@/lib/catalog";
import { PLAN_B, SIGNS } from "@/lib/signs";
import { speak, useStore } from "@/lib/client";
import { at, categoryLabel, fmt, itemText, useT } from "@/lib/strings";
import { ArrowRight, Bookmark, CATEGORY_ICON, Expand, External, Phone, Share, Speaker } from "./Icons";
import { ShowSheet } from "./ShowSheet";
import { Nearby } from "./Nearby";

const URGENCY_CLS: Record<Urgency, string> = {
  low: "bg-stone-100 text-stone-600",
  medium: "bg-amber-100 text-amber-800",
  high: "bg-orange-100 text-orange-800",
  emergency: "bg-shu text-white",
};
const URGENCY_DOT: Record<Urgency, string> = { low: "bg-stone-400", medium: "bg-amber-500", high: "bg-orange-500", emergency: "bg-white" };

export function CallButton({ kind, big }: { kind: "call_119" | "call_110"; big?: boolean }) {
  const num = kind === "call_119" ? PHONE.ambulance_fire : PHONE.police;
  const { t } = useT();
  const what = kind === "call_119" ? t.card.ambulanceFire : t.card.police;
  return (
    <a
      href={`tel:${num}`}
      className={`group flex w-full items-center gap-4 rounded-2xl bg-shu px-5 text-white active:brightness-95 ${big ? "py-5" : "py-4"}`}
    >
      <span className={`flex shrink-0 items-center justify-center rounded-full bg-white/20 ${big ? "h-14 w-14" : "h-11 w-11"}`}>
        <Phone size={big ? 26 : 20} />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className={`tnum block leading-none font-bold tracking-tight ${big ? "text-[2.6rem]" : "text-3xl"}`}>{num}</span>
        <span className="mt-1.5 block text-sm font-medium opacity-90">{what}</span>
      </span>
      <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-shu">{t.common.call}</span>
    </a>
  );
}

export type CardMeta = { urgency?: Urgency; constraints?: string[]; engine?: Engine | null; ms?: number };

function Overline({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[11px] font-bold tracking-[0.08em] uppercase ${className}`}>{children}</p>;
}

export function Card({ item, say, meta, onNotThis, h1 }: { item: CatalogItem; say?: string; meta?: CardMeta; onNotThis?: () => void; h1?: boolean }) {
  const Title = h1 ? "h1" : "h2";
  const { t, c, lang } = useT();
  const x = itemText(c, item);
  const next = at<readonly string[]>(c.next, item.id);
  const planB = PLAN_B[item.id];
  const planBText = at<string>(c.planB, item.id);
  const [showing, setShowing] = useState(false);
  const [shared, setShared] = useState(false);
  const { saved, toggleSaved } = useStore();
  const isSaved = saved.includes(item.id);
  const isCall = item.card === "call";
  const callKind = item.id === "call_110" ? "call_110" : "call_119";
  const Icon = CATEGORY_ICON[item.category] ?? CATEGORY_ICON.none;
  const h = hue(item.category);
  const [taxiDest, setTaxiDest] = useState("");
  const { profile } = useStore();
  const [med, setMed] = useState<MedPick>(NO_MED);
  const [lost, setLost] = useState<LostPick>({ what: null, color: null, when: null, where: "train" });
  const [ask, setAsk] = useState("spicy");
  const isMed = item.id === "medical_find" || item.id === "pharmacy";
  const isLost = item.id === "lost_on_train" || item.id === "lost_item";
  // Allergy and diet come from "My cards" so they are remembered; the taxi destination, symptoms
  // and lost item are per use.
  const built =
    item.id === "allergy" ? buildAllergy(profile.allergies, profile.severe, c)
    : item.id === "diet" ? (profile.diet ? buildDiet(profile.diet, c) : null)
    : isMed ? buildMedical(med, profile.allergies, item.id === "pharmacy" ? "pharmacy" : "doctor", c)
    : isLost ? buildLost(lost, c)
    : item.id === "ask_staff" ? buildAsk(ask, c)
    : taxiDest ? buildTaxi(taxiDest, c) : null;
  const [notice, setNotice] = useState<string | null>(null);
  const ja = built?.ja ?? item.show_ja;
  // A Japanese reader already reads the Japanese line itself: no second line with the same meaning.
  const meaning = lang === "ja" ? undefined : built?.meaning ?? at<string>(c.show, item.id);
  // The model writes its one-line summary in English only.
  const sayLine = lang === "en" ? say : undefined;
  const big = built?.big;

  function play() {
    if (!ja) return;
    const r = speak(big ? `${big}。${ja}` : ja);
    if (r !== "ok") {
      setNotice(t.speak[r]);
      setTimeout(() => setNotice(null), 3500);
    }
  }

  async function share() {
    const url = `${location.origin}/card/${item.id}`;
    try {
      if (navigator.share) await navigator.share({ title: x.title, text: x.first_step, url });
      else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 1500);
      }
    } catch {}
  }

  return (
    <article className="rise overflow-hidden rounded-[22px] bg-white ring-1 ring-stone-200">
      {/* A thin rule in the topic's colour, like a line colour on a station sign */}
      <div className={`h-1 ${h.bar}`} aria-hidden />
      <header className="border-b border-stone-100 px-5 pt-4 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${h.chip}`}>
              <Icon size={21} />
            </span>
            <div>
              <Overline className={h.ink}>{categoryLabel(c, item.category)}</Overline>
              <p className="mt-0.5 text-xs font-medium text-stone-500">{t.card.kind[item.card]}</p>
            </div>
          </div>
          {!isCall ? (
            <div className="flex gap-1.5">
              <button type="button" onClick={share} aria-label={t.card.share} className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-stone-600 ring-1 ring-stone-200 active:bg-stone-50">
                {shared ? <span className="text-[9px] font-bold">{t.common.copied}</span> : <Share size={17} />}
              </button>
              <button
                type="button"
                onClick={() => toggleSaved(item.id)}
                aria-label={isSaved ? t.card.unsave : t.card.save}
                aria-pressed={isSaved}
                className={`flex h-9 w-9 items-center justify-center rounded-full ring-1 ${isSaved ? "bg-ink text-white ring-ink" : "bg-white text-stone-600 ring-stone-200 active:bg-stone-50"}`}
              >
                <Bookmark size={17} filled={isSaved} />
              </button>
            </div>
          ) : null}
        </div>
        <Title className="mt-3.5 text-[1.65rem] leading-[1.18] font-bold tracking-[-0.015em] text-balance text-ink">{x.title}</Title>
        {meta && (meta.urgency || meta.constraints?.length) ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {meta.urgency ? (
              <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${URGENCY_CLS[meta.urgency]}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${URGENCY_DOT[meta.urgency]}`} />
                {c.urgency[meta.urgency]}
              </span>
            ) : null}
            {meta.constraints?.map((k) => (
              <span key={k} className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-stone-700 ring-1 ring-stone-200">
                {at<string>(c.constraints, k) ?? k}
              </span>
            ))}
          </div>
        ) : null}
      </header>

      <div className="px-5 pt-4 pb-5">
        {sayLine ? (
          <p className="border-l-2 border-stone-300 pl-3 text-[15px] leading-relaxed text-stone-700">{sayLine}</p>
        ) : null}

        <div className={sayLine ? "mt-5" : ""}>
          <Overline className="text-stone-400">{t.card.whatToDo}</Overline>
          <div className="mt-2 flex gap-3">
            <span className="tnum flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">1</span>
            <p className="pt-0.5 text-[16px] leading-relaxed font-medium text-ink">{x.first_step}</p>
          </div>
          {next ? (
            <>
              <p className="mt-4 text-[11px] font-semibold tracking-wide text-stone-500 uppercase">{t.card.then}</p>
              <ol className="mt-1.5 space-y-2">
                {next.map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="tnum flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold text-stone-600 ring-1 ring-stone-300">{i + 2}</span>
                    <p className="pt-0.5 text-[15px] leading-relaxed text-stone-700">{s}</p>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
        </div>

        {ja ? (
          <div className="mt-5 overflow-hidden rounded-2xl bg-kin ring-1 ring-amber-200/70">
            <div className="flex items-center justify-between px-4 pt-3.5">
              <Overline className="text-amber-800">
                {t.card.showStaff} · <span lang="ja">日本語</span>
              </Overline>
            </div>
            <Builder id={item.id} onDest={setTaxiDest} />
            {item.id === "ask_staff" ? <AskBuilder value={ask} onChange={setAsk} /> : null}
            {isMed ? <MedicalBuilder value={med} onChange={setMed} /> : null}
            {isLost ? <LostBuilder value={lost} onChange={setLost} fixedWhere={item.id === "lost_on_train"} /> : null}
            {big ? <p className="mx-4 mt-2 rounded-xl bg-white px-3 py-2 text-2xl font-bold break-words text-ink">{big}</p> : null}
            <p lang="ja" className="px-4 pt-2 text-[1.35rem] leading-[1.55] font-bold text-ink">
              {ja}
            </p>
            {meaning ? <p className="px-4 pt-1.5 text-sm leading-relaxed text-stone-600">{meaning}</p> : null}
            {notice ? (
              <p role="status" className="mx-4 mt-2 rounded-lg bg-ink px-3 py-2 text-xs text-white">
                {notice}
              </p>
            ) : null}
            <div className="mt-3.5 grid grid-cols-[1fr_auto] gap-2 border-t border-amber-200/70 bg-amber-50/60 p-2.5">
              <button type="button" onClick={() => setShowing(true)} className="flex items-center justify-center gap-2 rounded-xl bg-ink py-2.5 text-sm font-semibold text-white active:bg-black">
                <Expand size={17} /> {t.card.showFull}
              </button>
              <button type="button" onClick={play} className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-ink ring-1 ring-amber-200 active:bg-amber-50" aria-label={t.card.playAria}>
                <Speaker size={17} /> {t.play}
              </button>
            </div>
          </div>
        ) : null}

        {item.id === "trash" ? <Nearby mode="trash" /> : item.id === "toilet" ? <Nearby mode="toilet" /> : item.id === "cash_atm" || item.id === "card_declined" ? <Nearby mode="atm" /> : null}

        {SIGNS[item.id] ? <SignTable id={item.id} /> : null}

        {["taxfree_refund", "taxfree_airport", "departure_tax"].includes(item.id) ? (
          <Link href="/leaving" className="mt-5 flex items-center justify-between rounded-2xl bg-stone-50 px-4 py-3 text-sm font-semibold text-ink ring-1 ring-stone-200 active:bg-stone-100">
            <span>{t.card.leavingLink}</span>
            <ArrowRight size={15} />
          </Link>
        ) : null}

        <div className="mt-5">
          {isCall ? (
            <CallButton kind={callKind} />
          ) : item.id === "hotline" || item.id === "fallback" ? (
            <a href={`tel:${PHONE.jnto_hotline}`} className={`flex w-full items-center justify-between rounded-2xl ${h.cta} px-5 py-4 font-semibold text-white active:brightness-95`}>
              <span className="flex items-center gap-2.5">
                <Phone size={18} /> <span className="tnum">{PHONE.jnto_hotline}</span>
              </span>
              <span className="text-sm opacity-90">{t.card.hotline24}</span>
            </a>
          ) : item.url ? (
            <a href={item.url} target="_blank" rel="noopener noreferrer" className={`flex w-full items-center justify-between gap-3 rounded-2xl ${h.cta} px-5 py-4 text-white active:brightness-95`}>
              <span className="min-w-0">
                <span className="block text-[11px] font-semibold tracking-wide text-white/75 uppercase">{item.source.includes("App Store") ? t.card.getApp : MAP_SOURCES.has(item.source) ? t.card.openMap : t.card.officialSite}</span>
                <span className="block truncate font-semibold">{x.source}</span>
              </span>
              <External size={18} className="shrink-0" />
            </a>
          ) : null}
        </div>

        {item.alt_url ? (
          <a href={item.alt_url} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center justify-between rounded-2xl px-5 py-3 text-sm font-semibold text-ink ring-1 ring-stone-200 active:bg-stone-50">
            <span>{fmt(t.card.orOpen, { source: x.alt_source ?? "" })}</span>
            <External size={16} className="shrink-0 text-stone-500" />
          </a>
        ) : null}

        {planB && planBText && catalogById.get(planB) ? (
          <Link href={`/card/${planB}`} className="mt-3 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm ring-1 ring-stone-200 active:bg-stone-50">
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold tracking-wide text-stone-400 uppercase">{t.card.planB}</span>
              <span className="block font-semibold text-ink">{planBText}</span>
            </span>
            <ArrowRight size={15} className="shrink-0 text-stone-500" />
          </Link>
        ) : null}
      </div>

      <footer className="flex items-center justify-between gap-3 border-t border-stone-100 px-5 py-3 text-xs text-stone-500">
        <span className="min-w-0 truncate">
          {isCall ? t.card.callFooter : fmt(t.card.checked, { source: x.source ?? t.card.writtenByUs, date: item.checked_at })}
        </span>
        {onNotThis ? (
          <button type="button" onClick={onNotThis} className="shrink-0 rounded-full bg-stone-100 px-3 py-1.5 font-semibold text-stone-700 active:bg-stone-200">
            {t.card.notThis}
          </button>
        ) : (
          <Link href={`/card/${item.id}`} className="flex shrink-0 items-center gap-1 font-semibold text-stone-700">
            {t.card.open} <ArrowRight size={13} />
          </Link>
        )}
      </footer>

      {meta?.engine ? (
        <div className={`flex items-center justify-between px-5 py-2 text-[11px] font-medium ${meta.engine === "model" ? "bg-ai text-white" : "bg-stone-100 text-stone-600"}`}>
          <span>{t.card.engine[meta.engine]}</span>
          {typeof meta.ms === "number" ? <span className="tnum">{(meta.ms / 1000).toFixed(2)} s</span> : null}
        </div>
      ) : null}

      {showing && ja ? <ShowSheet ja={ja} meaning={meaning} big={big} context={x.title} onClose={() => setShowing(false)} /> : null}
    </article>
  );
}

const MAP_SOURCES = new Set(["Google Maps", "Coin Locker Navi"]);

// Decodes the Japanese the traveller will see on the spot (panel buttons, bin labels).
function SignTable({ id }: { id: string }) {
  const { t, c, lang } = useT();
  const sign = SIGNS[id];
  const text = c.signs[sign.text];
  return (
    <section className="mt-5">
      <Overline className="text-stone-400">{fmt(t.card.signs, { title: text.title })}</Overline>
      <dl className="mt-2 divide-y divide-stone-100 overflow-hidden rounded-2xl ring-1 ring-stone-200">
        {sign.rows.map((r, i) => (
          <div key={r.ja} className={`grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-3 px-4 py-2.5 ${r.warn ? "bg-red-50" : "bg-white"}`}>
            <dt lang="ja" className="text-[17px] font-bold text-ink">{r.ja}</dt>
            {/* In Japanese the label already says it; keep only the warnings (e.g. 呼出 is not flush). */}
            <dd className={`text-sm ${r.warn ? "font-semibold text-red-700" : "text-stone-600"}`}>{lang === "ja" && !r.warn ? "" : text.rows[i]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// Lets the traveller fill in the blank in the Japanese: which allergen, which diet, where to go.
function Builder({ id, onDest }: { id: string; onDest: (dest: string) => void }) {
  const { profile, setProfile } = useStore();
  const { t, c } = useT();
  const [dest, setDest] = useState("");
  const setDestAndBuild = (v: string) => {
    setDest(v);
    onDest(v);
  };

  if (id === "allergy") {
    const picked = profile.allergies;
    return (
      <div className="px-4 pt-2">
        <p className="text-xs font-semibold text-stone-600">{t.card.allergyHint}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {ALLERGENS.map((a) => {
            const on = picked.includes(a.id);
            return (
              <button
                key={a.id}
                type="button"
                aria-pressed={on}
                onClick={() => setProfile({ allergies: on ? picked.filter((x) => x !== a.id) : [...picked, a.id] })}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition ${on ? "bg-ink text-white ring-ink" : "bg-white text-stone-700 ring-amber-200"}`}
              >
                {c.allergens[a.id]}
              </button>
            );
          })}
        </div>
        <label className="mt-2.5 flex items-center gap-2 text-xs font-semibold text-stone-700">
          <input type="checkbox" checked={profile.severe} onChange={(e) => setProfile({ severe: e.target.checked })} className="h-4 w-4 accent-shu" />
          {t.card.severe}
        </label>
      </div>
    );
  }
  if (id === "diet") {
    return (
      <div className="flex gap-1.5 px-4 pt-2" role="radiogroup" aria-label={t.card.dietAria}>
        {DIETS.map((d) => (
          <button
            key={d.id}
            type="button"
            role="radio"
            aria-checked={profile.diet === d.id}
            onClick={() => setProfile({ diet: profile.diet === d.id ? null : d.id })}
            className={`flex-1 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${profile.diet === d.id ? "bg-ink text-white ring-ink" : "bg-white text-stone-700 ring-amber-200"}`}
          >
            {c.diets[d.id].label}
          </button>
        ))}
      </div>
    );
  }
  if (id === "taxi") {
    const canSave = dest.trim() && dest.trim() !== profile.hotel;
    return (
      <div className="px-4 pt-2">
        <label htmlFor="taxi-dest" className="text-xs font-semibold text-stone-600">
          {t.card.taxiLabel}
        </label>
        <input
          id="taxi-dest"
          value={dest}
          onChange={(e) => setDestAndBuild(e.target.value)}
          placeholder={fmt(t.common.addressExample, { example: "東京都台東区浅草2-3-1" })}
          className="mt-1.5 w-full rounded-xl bg-white px-3 py-2.5 text-base ring-1 ring-amber-200 outline-none focus:ring-2 focus:ring-ai"
        />
        <div className="mt-2 flex flex-wrap gap-1.5">
          {profile.hotel && dest !== profile.hotel ? (
            <button type="button" onClick={() => setDestAndBuild(profile.hotel)} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink ring-1 ring-amber-200">
              {t.card.toMyHotel}
            </button>
          ) : null}
          {canSave ? (
            <button type="button" onClick={() => setProfile({ hotel: dest.trim() })} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 ring-1 ring-amber-200">
              {t.card.saveAsHotel}
            </button>
          ) : null}
        </div>
      </div>
    );
  }
  return null;
}

export function ItemRow({ item, onClick }: { item: CatalogItem; onClick?: () => void }) {
  const { c } = useT();
  const x = itemText(c, item);
  const Icon = CATEGORY_ICON[item.category] ?? CATEGORY_ICON.none;
  const h = hue(item.category);
  const inner = (
    <>
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${h.tint} ${h.ink}`}>
        <Icon size={19} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 block text-[15px] leading-snug font-semibold text-ink">{x.title}</span>
        <span className="mt-0.5 block truncate text-[13px] text-stone-500">{x.first_step}</span>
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
