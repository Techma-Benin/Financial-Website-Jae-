import { PageHero } from "@/components/sections/PageHero";
import { servicesHero } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

const hero = servicesHero;

export const metadata = pageMetadata({ ...hero, path: "/services" });

export default function ServicesPage() {
  return <PageHero {...hero} />;
}
