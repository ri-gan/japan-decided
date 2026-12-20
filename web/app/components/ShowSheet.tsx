"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { speak } from "@/lib/client";
import { useT } from "@/lib/strings";
import { STAFF_REPLIES } from "@/lib/phrases";
import { Copy, Check, Rotate, Speaker, X } from "./Icons";

// Full-screen "show this to staff" mode. Big Japanese text, flips 180° for the person across
// the counter, read aloud, copy. Staff can answer by tapping; the traveller sees the meaning
// in their own language.
export function ShowSheet({
  ja,
  meaning,
  big,
  context,
  replies = true,
  onClose,
}: {
  ja: string;
  meaning?: string;
  big?: string;
  context?: string;
  replies?: boolean;
  onClose: () => void;
}) {
  const { t, c } = useT();
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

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

  function play() {
    const r = speak(big ? `${big}。${ja}` : ja);
    if (r !== "ok") {
      setNotice(t.speak[r]);
      setTimeout(() => setNotice(null), 3500);
    }
  }

  const answered = STAFF_REPLIES.find((r) => r.id === reply);

  // Portal to <body>: a transformed ancestor (the card's entrance animation) would otherwise
  // become the containing block and the "full screen" sheet would only cover the card.
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={t.showSheet.title} className="fixed inset-0 z-50 flex flex-col bg-kin">
      <div className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 shadow-sm" aria-label={t.common.close}>
          <X size={22} />
        </button>
        <p className="truncate px-3 text-sm font-semibold text-stone-600">{context ?? t.showSheet.title}</p>
        <span className="w-11" />
      </div>

      {/* Staff-facing side: flips as one block */}
      <div className={`flex min-h-0 flex-1 flex-col overflow-y-auto px-6 transition-transform duration-500 ${flipped ? "rotate-180" : ""}`}>
        <div className="my-auto py-4">
        <p lang="ja" className="text-center text-sm font-medium text-amber-900/70">
          すみません、こちらをご覧ください。
        </p>
        {big ? <p className="mt-4 rounded-2xl bg-white px-4 py-3 text-center text-[clamp(1.6rem,8vw,3rem)] leading-tight font-bold break-words text-ink shadow-sm">{big}</p> : null}
        <p lang="ja" className={`mt-4 text-center leading-[1.45] font-bold text-ink ${ja.length > 36 ? "text-[clamp(1.5rem,6.6vw,2.6rem)]" : "text-[clamp(1.9rem,8.5vw,3.4rem)]"}`}>
          {ja}
        </p>

        {replies ? (
          <div className="mt-7">
            <p lang="ja" className="text-center text-xs font-bold text-amber-900/70">
              お店の方へ：下のボタンでお答えください
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {STAFF_REPLIES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  lang="ja"
                  onClick={() => setReply(r.id)}
                  className={`rounded-xl px-2 py-3 text-base font-bold shadow-sm transition active:scale-95 ${reply === r.id ? "bg-ink text-white" : "bg-white text-ink"}`}
                >
                  {r.ja}
                </button>
              ))}
            </div>
          </div>
        ) : null}
        </div>
      </div>

      {/* Traveller-facing side: never flips */}
      <div className="px-4">
        {answered ? (
          <div className="rise mb-3 flex items-center justify-between gap-3 rounded-2xl bg-ai px-4 py-3 text-white" aria-live="polite">
            <span>
              <span className="block text-[11px] font-bold tracking-wider uppercase opacity-80">{t.showSheet.staffAnswered}</span>
              <span className="block text-xl font-bold">{c.staffReplies[answered.id]}</span>
            </span>
            <button type="button" onClick={() => setReply(null)} className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
              {t.common.clear}
            </button>
          </div>
        ) : meaning ? (
          <p className="mb-3 text-center text-sm leading-relaxed text-stone-600">“{meaning}”</p>
        ) : null}
        {notice ? (
          <p className="rise mb-3 rounded-xl bg-ink px-4 py-2.5 text-center text-sm text-white" role="status">
            {notice}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-3 gap-2 px-4 pb-safe">
        <button type="button" onClick={() => setFlipped((f) => !f)} className="flex flex-col items-center gap-1 rounded-2xl bg-white py-3 text-sm font-semibold shadow-sm active:bg-stone-100">
          <Rotate /> {flipped ? t.showSheet.turnBack : t.showSheet.flip}
        </button>
        <button type="button" onClick={play} className="flex flex-col items-center gap-1 rounded-2xl bg-white py-3 text-sm font-semibold shadow-sm active:bg-stone-100">
          <Speaker /> {t.showSheet.playAloud}
        </button>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(big ? `${big}\n${ja}` : ja);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            } catch {
              setNotice(t.showSheet.copyNeedsHttps);
              setTimeout(() => setNotice(null), 3000);
            }
          }}
          className="flex flex-col items-center gap-1 rounded-2xl bg-white py-3 text-sm font-semibold shadow-sm active:bg-stone-100"
        >
          {copied ? <Check /> : <Copy />} {copied ? t.common.copied : t.common.copy}
        </button>
      </div>
    </div>,
    document.body,
  );
}
