import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { catalog, catalogById } from "@/lib/catalog";
import { Card, ItemRow } from "../../components/Card";
import { ArrowLeft } from "../../components/Icons";
import { ResultNudge } from "../../components/TimeNudge";

export function generateStaticParams() {
  return catalog.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/card/[id]">): Promise<Metadata> {
  const { id } = await params;
  const item = catalogById.get(id);
  return item ? { title: `${item.title} · Japan, decided.`, description: item.first_step } : {};
}

export default function CardPage({ params }: PageProps<"/card/[id]">) {
  return (
    <main className="pb-nav mx-auto w-full max-w-md px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <Link href="/" className="flex items-center gap-1 text-sm font-medium text-stone-500">
        <ArrowLeft size={16} /> Home
      </Link>
      <Suspense fallback={<div className="mt-4 h-80 animate-pulse rounded-[28px] bg-white/70" />}>
        <CardBody params={params} />
      </Suspense>
    </main>
  );
}

async function CardBody({ params }: { params: PageProps<"/card/[id]">["params"] }) {
  const { id } = await params;
  const item = catalogById.get(id);
  if (!item) notFound();
  const related = catalog.filter((c) => c.category === item.category && c.id !== item.id).slice(0, 4);
  return (
    <>
      <div className="mt-4 flex flex-col gap-3">
        <ResultNudge id={item.id} />
        <Card item={item} h1 />
      </div>
      {related.length ? (
        <section className="mt-8">
          <h2 className="text-xs font-bold tracking-wider text-stone-500 uppercase">Related</h2>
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
