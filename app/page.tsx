import { HomeEdgeBlur } from "@/components/motion/HomeEdgeBlur";
import { ExpertiseCards } from "@/components/sections/ExpertiseCards";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { InsightsRow } from "@/components/sections/InsightsRow";
import { MeetJae } from "@/components/sections/MeetJae";
import { SayHelloBand } from "@/components/sections/SayHelloBand";
import { ServicesScroll } from "@/components/sections/ServicesScroll";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({ ...home.hero, path: "/" });

const sections = [
  ["hero", Hero],
  ["expertise", ExpertiseCards],
  ["services", ServicesScroll],
  ["how-we-work", HowWeWork],
  ["meet-jae", MeetJae],
  ["insights", InsightsRow],
  ["faq", Faq],
  ["say-hello-band", SayHelloBand],
] as const;

export default function HomePage() {
  return (
    <>
      {sections.map(([key, Section]) => <Section key={key} />)}
      <HomeEdgeBlur />
    </>
  );
}
