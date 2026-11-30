import { ClientDashboard } from "@/components/sections/ClientDashboard";
import { portal } from "@/content/portal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  headline: portal.dashboard.headline,
  path: "/client/dashboard",
  noindex: true,
});

export default function DashboardPage() {
  return <ClientDashboard />;
}
