import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Headline } from "@/components/ui/Headline";
import { HazeSurface } from "@/components/ui/HazeSurface";

export type PageHeroProps = {
  headline: string;
  /** Small label above the headline. */
  eyebrow?: string;
  intro?: string;
  /** Name of a photo in /public/images shown as a card beside the text. */
  image?: string;
  children?: ReactNode;
  className?: string;
};

export function PageHero({
  headline,
  eyebrow,
  intro,
  image,
  children,
  className = "",
}: PageHeroProps) {
  return (
    <HazeSurface as="section" className={className}>
      <Container
        className={`grid items-end gap-10 pb-14 pt-28 sm:pb-20 sm:pt-32 ${image ? "lg:grid-cols-12 lg:gap-14" : ""}`}
      >
        <div className={image ? "lg:col-span-7" : undefined}>
          {eyebrow && <p className="eyebrow mb-4 text-gold-light">{eyebrow}</p>}
          <Headline as="h1" text={headline} className="display text-wrap!" />
          {intro && (
            <p className="mt-7 text-lg leading-relaxed text-white/75 sm:text-xl">
              {intro}
            </p>
          )}
          {children}
        </div>
        {image && (
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-xl border border-white/15 shadow-2xl lg:col-span-5 lg:block">
            <Image
              src={`/images/${image}.webp`}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 0px"
              className="object-cover"
            />
          </div>
        )}
      </Container>
    </HazeSurface>
  );
}
