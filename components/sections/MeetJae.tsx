import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";
import { MeetJaeMotion } from "./MeetJaeMotion";

export function MeetJae() {
  const { meet } = home;

  return (
    <MeetJaeMotion>
      <Container className="grid items-start gap-x-6 gap-y-10 md:grid-cols-12 lg:gap-x-8">
        <div className="min-w-0 md:col-span-6 md:col-start-7 md:row-start-1">
          <Eyebrow className="mb-5 text-cobalt">{meet.eyebrow}</Eyebrow>
          <Headline
            id="meet-jae-heading"
            text={meet.headline}
            className="heading"
          />
          <p className="mt-6 max-w-prose text-muted">{meet.intro}</p>

          <blockquote
            className="mt-8 border-l-2 border-cobalt pl-5 font-serif text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.15] italic"
            data-meet-quote
          >
            {meet.quote}
          </blockquote>

          <dl className="mt-9 grid gap-0 border-b border-line">
            {meet.pillars.map(({ title, text }) => (
              <div
                key={title}
                className="grid gap-x-4 gap-y-1 border-t border-line py-4 sm:grid-cols-[7.5rem_1fr]"
              >
                <dt className="font-semibold">{title}</dt>
                <dd className="text-muted">{text}</dd>
              </div>
            ))}
          </dl>

          <ButtonLink href="/who-we-are" variant="secondary" className="mt-8">
            {meet.link}
          </ButtonLink>
        </div>

        <figure className="min-w-0 md:col-span-5 md:col-start-1 md:row-start-1">
          <div
            className="relative aspect-[5/4] overflow-hidden rounded-card bg-mist md:aspect-[4/5]"
            data-meet-portrait
          >
            <Image
              src={`/images/${meet.image}.webp`}
              alt="Two people talk by a tall window with a laptop open in front of them."
              fill
              sizes="(min-width: 1376px) 520px, (min-width: 768px) 41vw, 92vw"
              className="object-cover object-[55%_50%]"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted">
            {meet.imagePlaceholder}
          </figcaption>
        </figure>
      </Container>
    </MeetJaeMotion>
  );
}
