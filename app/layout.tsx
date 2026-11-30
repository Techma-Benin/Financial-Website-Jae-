import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/motion/PageTransition";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";
import { siteSharingImage, siteUrl } from "@/lib/metadata";
import "./globals.css";

const instrument = localFont({
  src: "./fonts/instrument-sans.woff2",
  variable: "--font-instrument",
  display: "swap",
  weight: "400 700",
});

const newsreader = localFont({
  src: [
    { path: "./fonts/newsreader.woff2", style: "normal", weight: "200 800" },
    {
      path: "./fonts/newsreader-italic.woff2",
      style: "italic",
      weight: "200 800",
    },
  ],
  variable: "--font-newsreader",
  display: "swap",
  preload: false,
});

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
    <html lang="en" className={`${instrument.variable} ${newsreader.variable}`}>
      <body>
        <a
          href="#main-content"
          className="site-skip site-button site-button--primary"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
