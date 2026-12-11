import { HomeEdgeBlur } from "@/components/motion/HomeEdgeBlur";
import { ExpertiseSlider } from "@/components/sections/ExpertiseSlider";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { InsightsRow } from "@/components/sections/InsightsRow";
import { SayHelloBand } from "@/components/sections/SayHelloBand";
import { ServicesAccordion } from "@/components/sections/ServicesAccordion";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...home.hero, path: "/" });

const sections = [
  ["hero", Hero],
  ["expertise", ExpertiseSlider],
  ["services", ServicesAccordion],
  ["insights", InsightsRow],
  ["faq", Faq],
  ["say-hello-band", SayHelloBand],
] as const;

export default function HomePage() {
  return (
    <>
      {sections.map(([key, Section]) => (
        <Section key={key} />
      ))}
      <HomeEdgeBlur />
    </>
  );
}
