import type { Metadata } from "next";
import { en } from "@/lib/content/en";
import { HowClient } from "./HowClient";

export const metadata: Metadata = en.meta.how;

// The text depends on the language chosen on the phone, so the page body is a client component.
export default function HowPage() {
  return <HowClient />;
}
