import { PageHero } from "@/components/sections/PageHero";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";

const hero = home.hero;

export const metadata = pageMetadata({ ...hero, path: "/" });

export default function HomePage() {
  return <PageHero {...hero} />;
}
