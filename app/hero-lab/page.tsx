import type { Metadata } from "next";
import { HeroLab } from "@/components/hero-lab/HeroLab";

export const metadata: Metadata = {
  title: "Hero lab",
  description: "Internal page to compare hero concepts.",
  robots: { index: false, follow: false },
};

export default function HeroLabPage() {
  return <HeroLab />;
}
