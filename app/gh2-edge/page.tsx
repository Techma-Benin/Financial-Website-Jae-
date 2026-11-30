import { PageHero } from "@/components/sections/PageHero";
import { gh2Edge } from "@/content/gh2-edge";
import { pageMetadata } from "@/lib/metadata";

const hero = gh2Edge.hero;

export const metadata = pageMetadata({ ...hero, path: "/gh2-edge" });

export default function Gh2EdgePage() {
  return <PageHero {...hero} />;
}
