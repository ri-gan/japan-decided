"use client";

import Link from "next/link";
import { catalog, catalogById } from "@/lib/catalog";
import { useT } from "@/lib/strings";
import { Card, ItemRow } from "../../components/Card";
import { ArrowLeft } from "../../components/Icons";
import { ResultNudge } from "../../components/TimeNudge";

export function HomeLink() {
  const { t } = useT();
  return (
    <Link href="/" className="flex items-center gap-1 text-sm font-medium text-stone-500">
      <ArrowLeft size={16} /> {t.common.home}
    </Link>
  );
}

// One card and its neighbours, in the language chosen on the phone.
export function CardPageClient({ id }: { id: string }) {
  const { t } = useT();
  const item = catalogById.get(id);
  if (!item) return null;
  const related = catalog.filter((c) => c.category === item.category && c.id !== item.id).slice(0, 4);
  return (
    <>
      <div className="mt-4 flex flex-col gap-3">
        <ResultNudge id={item.id} />
        <Card item={item} h1 />
      </div>
      {related.length ? (
        <section className="mt-8">
          <h2 className="text-xs font-bold tracking-wider text-stone-500 uppercase">{t.card.related}</h2>
          <ul className="mt-3 divide-y divide-stone-100 overflow-hidden rounded-2xl bg-white ring-1 ring-stone-200/80">
            {related.map((r) => (
              <li key={r.id}>
                <ItemRow item={r} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
