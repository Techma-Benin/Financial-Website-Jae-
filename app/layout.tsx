import type { Metadata } from "next";
import "@fontsource-variable/source-serif-4/index.css";
import "@fontsource-variable/inter/index.css";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/motion/PageTransition";
import { ScrollAnimations } from "@/components/motion/ScrollAnimations";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";
import { siteSharingImage, siteUrl } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.footerLine,
  openGraph: {
    title: site.name,
    description: site.footerLine,
    siteName: site.name,
    type: "website",
    images: [siteSharingImage],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main-content"
          className="site-skip site-button site-button--primary"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <ScrollAnimations />
          <Header />
          <div className="relative z-10 rounded-b-[2rem] bg-paper">
            <PageTransition>{children}</PageTransition>
          </div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
