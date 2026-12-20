"use client";

import { useEffect, useState } from "react";
import { speak } from "@/lib/client";
import { Copy, Check, Rotate, Speaker, X } from "./Icons";

// Full-screen "show this to staff" mode. Big Japanese text, can be flipped 180°
// for the person across the counter, read aloud, or copied.
export function ShowSheet({ ja, en, context, onClose }: { ja: string; en?: string; context?: string; onClose: () => void }) {
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label="Show this to staff" className="fixed inset-0 z-50 flex flex-col bg-kin">
      <div className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/70" aria-label="Close">
          <X size={22} />
        </button>
        <p className="text-sm font-medium text-stone-600">{context ?? "Show this to staff"}</p>
        <span className="w-11" />
      </div>

      <div className={`flex flex-1 flex-col items-center justify-center px-7 text-center transition-transform duration-500 ${flipped ? "rotate-180" : ""}`}>
        <p lang="ja" className="text-[clamp(2rem,9vw,3.6rem)] leading-snug font-bold text-ink">
          {ja}
        </p>
        <p lang="ja" className="mt-6 text-base text-stone-600">
          すみません、こちらをご覧ください。
        </p>
      </div>

      {en && !flipped ? <p className="px-7 pb-4 text-center text-sm text-stone-600">“{en}”</p> : null}

      <div className="grid grid-cols-3 gap-2 px-4 pb-safe">
        <button type="button" onClick={() => setFlipped((f) => !f)} className="flex flex-col items-center gap-1 rounded-2xl bg-white py-3 text-sm font-medium active:bg-stone-100">
          <Rotate /> {flipped ? "Turn back" : "Flip for staff"}
        </button>
        <button type="button" onClick={() => speak(ja)} className="flex flex-col items-center gap-1 rounded-2xl bg-white py-3 text-sm font-medium active:bg-stone-100">
          <Speaker /> Play aloud
        </button>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(ja);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            } catch {}
          }}
          className="flex flex-col items-center gap-1 rounded-2xl bg-white py-3 text-sm font-medium active:bg-stone-100"
        >
          {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
