import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { HeroMotion } from "./HeroMotion";
import styles from "./Hero.module.css";

export function Hero() {
  const { hero } = home;

  return (
    <HeroMotion>
      <Container className={styles.copy}>
        <Eyebrow className="mb-6 text-cobalt">{hero.eyebrow}</Eyebrow>
        <Headline
          as="h1"
          text={hero.headline}
          id="home-heading"
          className="display mx-auto max-w-[68rem]"
        />
        <p className="body-large mx-auto mt-7 max-w-2xl text-muted">
          {hero.intro}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={site.hello.href}>{hero.primary}</ButtonLink>
          <ButtonLink href="#services" variant="secondary">
            {hero.secondary}
          </ButtonLink>
        </div>
        <p className="mt-4 text-sm text-muted">{hero.note}</p>
      </Container>
      <div className={styles.media} data-hero-media>
        <Image
          src={`/images/${hero.image}.webp`}
          alt="Two people talk across a table with a laptop and a tablet."
          fill
          preload
          sizes="100vw"
          className="object-cover object-[50%_44%]"
        />
      </div>
    </HeroMotion>
  );
}
