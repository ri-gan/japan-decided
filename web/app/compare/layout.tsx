import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Before vs after training",
  description: "The same 4B model before and after Adaption training, side by side.",
};

export default function Layout({ children }: LayoutProps<"/compare">) {
  return children;
}
