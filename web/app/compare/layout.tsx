import type { Metadata } from "next";
import { en } from "@/lib/content/en";

export const metadata: Metadata = en.meta.compare;

export default function Layout({ children }: LayoutProps<"/compare">) {
  return children;
}
