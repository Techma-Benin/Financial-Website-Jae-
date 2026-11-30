import { PageHero } from "@/components/sections/PageHero";
import { contact } from "@/content/contact";
import { pageMetadata } from "@/lib/metadata";

const hero = contact.hero;

export const metadata = pageMetadata({ ...hero, path: "/say-hello" });

export default function SayHelloPage() {
  return <PageHero {...hero} />;
}
