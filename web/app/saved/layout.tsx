import type { Metadata } from "next";
import { en } from "@/lib/content/en";

export const metadata: Metadata = en.meta.saved;

export default function Layout({ children }: LayoutProps<"/saved">) {
  return children;
}
