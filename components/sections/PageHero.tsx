import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";

export type PageHeroProps = {
  headline: string;
  eyebrow?: string;
  intro?: string;
  children?: ReactNode;
  className?: string;
};

export function PageHero({
  eyebrow,
  headline,
  intro,
  children,
  className = "",
}: PageHeroProps) {
  return (
    <section className={`page-hero ${className}`}>
      <Container>
        <div className="section-heading">
          {eyebrow && <Eyebrow className="mb-6">{eyebrow}</Eyebrow>}
          <Headline as="h1" text={headline} className="display" />
          {intro && <p className="body-large mt-6 max-w-2xl">{intro}</p>}
          {children}
        </div>
      </Container>
    </section>
  );
}
