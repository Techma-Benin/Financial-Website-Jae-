import { PageHero } from "@/components/sections/PageHero";
import { about } from "@/content/about";
import { pageMetadata } from "@/lib/metadata";

const hero = about.hero;

export const metadata = pageMetadata({ ...hero, path: "/who-we-are" });

export default function WhoWeArePage() {
  return <PageHero {...hero} />;
}
