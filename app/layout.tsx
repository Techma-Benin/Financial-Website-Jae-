import type { Metadata } from "next";
import { Outfit, Waiting_for_the_Sunrise, Young_Serif } from "next/font/google";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/motion/PageTransition";
import { GoldTitles } from "@/components/motion/GoldTitles";
import { GrainHover } from "@/components/motion/GrainHover";
import { FooterWordmarkMotion } from "@/components/motion/FooterWordmarkMotion";
import { ScrollAnimations } from "@/components/motion/ScrollAnimations";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";
import { siteSharingImage, siteUrl } from "@/lib/metadata";
import "./globals.css";

const heading = Young_Serif({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-young-serif" });
const body = Outfit({ subsets: ["latin"], display: "swap", variable: "--font-outfit" });
const tag = Waiting_for_the_Sunrise({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-sunrise" });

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
    <html lang="en" className={`${heading.variable} ${body.variable} ${tag.variable}`}>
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
          <div data-page-shell className="relative z-10 rounded-b-[2rem] bg-paper">
            <PageTransition>{children}</PageTransition>
            <Footer />
          </div>
          <FooterWordmarkMotion />
          <GrainHover />
          <GoldTitles />
          
        </SmoothScroll>
      </body>
    </html>
  );
}
