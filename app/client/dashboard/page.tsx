import { PageHero } from "@/components/sections/PageHero";
import { portal } from "@/content/portal";
import { pageMetadata } from "@/lib/metadata";

const hero = portal.dashboard;

export const metadata = pageMetadata({
  ...hero,
  path: "/client/dashboard",
  noindex: true,
});

export default function DashboardPage() {
  return (
    <PageHero {...hero}>
      <p className="mt-6 text-sm font-semibold">{portal.badge}</p>
    </PageHero>
  );
}
