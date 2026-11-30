import { PageHero } from "@/components/sections/PageHero";
import { portal } from "@/content/portal";
import { pageMetadata } from "@/lib/metadata";

const hero = portal.login;

export const metadata = pageMetadata({
  ...hero,
  path: "/client",
  noindex: true,
});

export default function ClientPage() {
  return (
    <PageHero {...hero}>
      <p className="mt-6 text-sm font-semibold">{portal.badge}</p>
    </PageHero>
  );
}
