import type { CatalogItem } from "@/lib/types";
import { PHONE } from "@/lib/constants";

const LABEL = { use: "USE THIS", show: "SHOW THIS", call: "CALL NOW" } as const;

export function CallButton({ kind }: { kind: "call_119" | "call_110" }) {
  const num = kind === "call_119" ? PHONE.ambulance_fire : PHONE.police;
  const what = kind === "call_119" ? "Ambulance / Fire" : "Police";
  return (
    <a
      href={`tel:${num}`}
      className="block w-full rounded-2xl bg-red-600 px-5 py-4 text-center text-lg font-semibold text-white active:bg-red-700"
    >
      Call {num} · {what}
    </a>
  );
}

export function Card({ item, say }: { item: CatalogItem; say?: string }) {
  const isCall = item.card === "call";
  const callKind = item.id === "call_110" ? "call_110" : "call_119";
  return (
    <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-zinc-200">
      <p className={`text-xs font-semibold tracking-widest ${isCall ? "text-red-600" : "text-blue-600"}`}>
        {LABEL[item.card]}
      </p>
      <h2 className="mt-2 text-2xl font-semibold leading-tight text-zinc-900">{item.title}</h2>
      {say ? <p className="mt-2 text-zinc-700">{say}</p> : null}
      <p className="mt-2 text-zinc-700">{item.first_step}</p>

      {item.show_ja ? (
        <div className="mt-4 rounded-2xl bg-amber-100 p-4">
          <p className="text-xl font-semibold leading-snug text-zinc-900" lang="ja">
            {item.show_ja}
          </p>
          <p className="mt-2 text-sm text-zinc-600">Show this to the staff.</p>
        </div>
      ) : null}

      <div className="mt-5">
        {isCall ? (
          <CallButton kind={callKind} />
        ) : item.id === "hotline" || item.id === "fallback" ? (
          <a
            href={`tel:${PHONE.jnto_hotline}`}
            className="block w-full rounded-2xl bg-blue-600 px-5 py-4 text-center font-semibold text-white active:bg-blue-700"
          >
            Call {PHONE.jnto_hotline} · 24h, English
          </a>
        ) : item.url ? (
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full rounded-2xl bg-blue-600 px-5 py-4 text-center font-semibold text-white active:bg-blue-700"
          >
            Open {item.source} →
          </a>
        ) : null}
      </div>

      <p className="mt-5 text-xs text-zinc-400">
        {isCall ? "Shown without waiting for AI" : `Source: ${item.source} · checked ${item.checked_at}`}
      </p>
    </article>
  );
}
