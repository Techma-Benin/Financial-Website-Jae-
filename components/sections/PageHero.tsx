import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { HazeSurface } from "@/components/ui/HazeSurface";

export type PageHeroProps = {
  headline: string;
  eyebrow?: string;
  intro?: string;
  /** Name of a photo in /public/images shown as a card beside the text. */
  image?: string;
  children?: ReactNode;
  className?: string;
};

export function PageHero({
  eyebrow,
  headline,
  intro,
  image,
  children,
  className = "",
}: PageHeroProps) {
  return (
    <HazeSurface as="section" className={className}>
      <Container className="grid items-end gap-10 pb-16 pt-40 sm:pb-24 sm:pt-48 lg:grid-cols-12 lg:gap-14">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          {eyebrow && (
            <Eyebrow className="mb-6 inline-flex items-center gap-2 text-white/70">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              {eyebrow}
            </Eyebrow>
          )}
          <Headline as="h1" text={headline} className="display" />
          {intro && (
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
              {intro}
            </p>
          )}
          {children}
        </div>
        {image && (
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-white/15 shadow-2xl lg:col-span-5 lg:block">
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
