import type { Metadata } from "next";
import { en } from "@/lib/content/en";

export const metadata: Metadata = en.meta.leaving;

export default function Layout({ children }: LayoutProps<"/leaving">) {
  return children;
}
