"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { catalogById } from "@/lib/catalog";
import { useStore } from "@/lib/client";
import { t } from "@/lib/i18n";
import { ArrowRight } from "./Icons";

// Uses the phone's clock only. Nothing is sent anywhere.
function subscribe(cb: () => void) {
  const t = setInterval(cb, 30_000);
  return () => clearInterval(t);
}
const minuteOfDay = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

function useMinute() {
  // -1 on the server: render nothing until the phone's own clock is known
  return useSyncExternalStore(subscribe, minuteOfDay, () => -1);
}

const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

const TRAIN = ["route", "airport_access", "ic_card", "food_search"];

export function nudgeFor(id: string, minute: number): { text: string; to: string } | null {
  if (minute < 0) return null;
  const h = Math.floor(minute / 60);
  const late = h >= 22 || h < 1;
  const deadNight = h >= 1 && h < 5;
  if (late && TRAIN.includes(id)) return { text: `It's ${hhmm(minute)}. Check your last train before you go.`, to: "last_train" };
  if (deadNight && [...TRAIN, "last_train"].includes(id)) return { text: `It's ${hhmm(minute)}. Most trains don't run at this hour.`, to: "taxi" };
  if ((h >= 20 || h < 8) && ["medical_find", "pharmacy"].includes(id))
    return { text: `It's ${hhmm(minute)}. Many clinics and pharmacies are closed now. The 24h visitor hotline can help you find one that's open.`, to: "hotline" };
  return null;
}

// Shown above the answer card when the time of day changes what to do first.
export function ResultNudge({ id }: { id: string }) {
  const minute = useMinute();
  const n = nudgeFor(id, minute);
  const target = n ? catalogById.get(n.to) : undefined;
  if (!n || !target) return null;
  return (
    <Link href={`/card/${n.to}`} className="rise flex items-center justify-between gap-3 rounded-2xl bg-ink px-4 py-3.5 text-white active:bg-black">
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold tracking-wide text-white/70 uppercase">Right now</span>
        <span className="block text-[15px] leading-snug font-semibold">{n.text}</span>
      </span>
      <ArrowRight size={16} className="shrink-0" />
    </Link>
  );
}

// Home: what people usually need at this hour.
export function RightNow() {
  const minute = useMinute();
  const T = t(useStore().lang);
  if (minute < 0) return null;
  const h = Math.floor(minute / 60);
  const ids = h >= 22 || h < 1 ? ["last_train", "taxi"] : h >= 1 && h < 5 ? ["taxi", "hotline"] : [];
  const items = ids.map((id) => catalogById.get(id)).filter((x) => !!x);
  if (!items.length) return null;
  return (
    <section className="mt-7" aria-label="Right now">
      <p className="px-1 text-[13px] font-bold text-ink">
        {T.rightNow} <span className="tnum ml-1 font-semibold text-stone-500">{hhmm(minute)}</span>
      </p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {items.map((it) => (
          <Link key={it.id} href={`/card/${it.id}`} className="flex items-center justify-between gap-2 rounded-2xl bg-white px-4 py-3 text-[15px] font-semibold text-ink ring-1 ring-stone-200 active:bg-stone-50">
            <span className="min-w-0">{it.title}</span>
            <ArrowRight size={15} className="shrink-0 text-stone-400" />
          </Link>
        ))}
      </div>
    </section>
  );
}
