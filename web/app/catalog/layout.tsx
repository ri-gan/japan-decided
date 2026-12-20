import type { Metadata } from "next";
import { en } from "@/lib/content/en";

export const metadata: Metadata = en.meta.catalog;

export default function Layout({ children }: LayoutProps<"/catalog">) {
  return children;
}
