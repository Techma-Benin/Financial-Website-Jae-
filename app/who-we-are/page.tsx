import { JaeStory } from "@/components/sections/JaeStory";
import { PageHero } from "@/components/sections/PageHero";
import { SayHelloBand } from "@/components/sections/SayHelloBand";
import { TeamOrbit } from "@/components/sections/TeamOrbit";
import { Values } from "@/components/sections/Values";
import { about } from "@/content/about";
import { pageMetadata } from "@/lib/metadata";

const hero = about.hero;

export const metadata = pageMetadata({ ...hero, path: "/who-we-are" });

export default function WhoWeArePage() {
  return (
    <>
      <PageHero {...hero} image="near-window" />
      <JaeStory />
      <Values />
      <TeamOrbit />
      <SayHelloBand />
    </>
  );
}
