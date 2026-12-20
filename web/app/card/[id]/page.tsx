import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { catalog, catalogById } from "@/lib/catalog";
import { CardPageClient, HomeLink } from "./CardPageClient";

export function generateStaticParams() {
  return catalog.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: PageProps<"/card/[id]">): Promise<Metadata> {
  const { id } = await params;
  const item = catalogById.get(id);
  return item ? { title: item.title, description: item.first_step } : {};
}

export default function CardPage({ params }: PageProps<"/card/[id]">) {
  return (
    <main className="pb-nav mx-auto w-full max-w-md px-5 pt-[max(1.25rem,env(safe-area-inset-top))]">
      <HomeLink />
      <Suspense fallback={<div className="mt-4 h-80 animate-pulse rounded-[28px] bg-white/70" />}>
        <CardBody params={params} />
      </Suspense>
    </main>
  );
}

// The server checks the id; the text is rendered on the phone in the chosen language.
async function CardBody({ params }: { params: PageProps<"/card/[id]">["params"] }) {
  const { id } = await params;
  if (!catalogById.has(id)) notFound();
  return <CardPageClient id={id} />;
}
