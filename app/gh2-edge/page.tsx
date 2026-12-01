import Image from "next/image";
import { HazeSurface } from "@/components/ui/HazeSurface";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { ProgramTimeline } from "@/components/sections/ProgramTimeline";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { gh2Edge } from "@/content/gh2-edge";
import { pageMetadata } from "@/lib/metadata";
import { submitContact } from "../say-hello/actions";

const { hero, stats, included, audience, topics, form } = gh2Edge;

export const metadata = pageMetadata({ ...hero, path: "/gh2-edge" });

export default function Gh2EdgePage() {
  return (
    <>
      <PageHero {...hero} image="consultation">
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="#join" variant="gold" arrow>
            {gh2Edge.button}
          </ButtonLink>
        </div>
        <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-6 border-t border-white/15 pt-8 sm:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label}>
              <dt className="text-4xl font-medium tracking-tight sm:text-5xl">
                {value}
              </dt>
              <dd className="mt-1 text-sm text-white/65">{label}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <ProgramTimeline />

      <section className="section-space bg-night text-white">
        <Container>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="heading md:col-span-7">{included.heading}</h2>
            <p className="max-w-md text-white/65 md:col-span-5">
              Everything is delivered by your lead adviser, in plain language.
            </p>
          </div>
          <ul role="list" data-stagger className="mt-14 grid gap-4 md:grid-cols-6">
            {included.items.map(({ title, text }, index) => {
              const span = [
                "md:col-span-4",
                "md:col-span-2",
                "md:col-span-2",
                "md:col-span-4",
                "md:col-span-3",
                "md:col-span-3",
              ][index];
              const tone =
                index === 0
                  ? "bg-mist text-ink"
                  : index === 3
                    ? "bg-linear-to-br from-gold-soft to-gold-light text-ink"
                    : "bg-turquoise-light/22 text-white";
              const muted =
                index === 0 || index === 3 ? "text-ink/85" : "text-white/90";
              const numberTone =
                index === 0
                  ? "text-turquoise-deep"
                  : index === 3
                    ? "text-gold-ink"
                    : "text-turquoise-light";
              return (
                <li
                  key={title}
                  className={`grain-card ${index === 0 || index === 3 ? "" : "grain-card--dark"} flex min-h-56 flex-col justify-between rounded-[1.75rem] p-7 sm:p-9 ${span} ${tone}`}
                >
                  <span className={`text-sm font-medium ${numberTone}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="subheading max-w-[18ch]">{title}</h3>
                    <p className={`mt-3 max-w-md ${muted}`}>{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="section-space bg-paper">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:col-span-5">
            <Image
              src="/images/work-table.webp"
              alt="Two advisers reviewing a plan at a table"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <Eyebrow className="mb-4 text-gold-ink">Audience</Eyebrow>
            <h2 className="heading max-w-[16ch]">{audience.heading}</h2>
            <ul role="list" data-stagger className="mt-12 grid gap-9">
              {audience.items.map(({ title, text }) => (
                <li key={title} className="max-w-xl">
                  <h3 className="subheading">{title}</h3>
                  <p className="mt-2 text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="section-space bg-mist">
        <Container className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-6">
            <Eyebrow className="mb-4 text-gold-ink">Questions</Eyebrow>
            <h2 className="heading mb-8">Before you join</h2>
            <Accordion items={topics} headingAs="h3" previewOnHover />
          </div>
          <div id="join" className="min-w-0 scroll-mt-28 lg:col-span-6">
            <HazeSurface className="rounded-[2rem] p-7 sm:p-10">
              <h2 className="subheading text-[clamp(1.75rem,3vw,2.25rem)]">
                {form.heading}
              </h2>
              <p className="mt-3 text-white/75">{form.text}</p>
              <div className="mt-8 text-ink">
                <ContactForm
                  mode="gh2-edge"
                  submitAction={submitContact.bind(null, "gh2-edge")}
                />
              </div>
            </HazeSurface>
          </div>
        </Container>
      </section>
    </>
  );
}
