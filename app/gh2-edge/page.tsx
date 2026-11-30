import Image from "next/image";
import { HazeSurface } from "@/components/ui/HazeSurface";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { gh2Edge } from "@/content/gh2-edge";
import { pageMetadata } from "@/lib/metadata";
import { submitContact } from "../say-hello/actions";

const { hero, stats, steps, included, audience, topics, form } = gh2Edge;

export const metadata = pageMetadata({ ...hero, path: "/gh2-edge" });

export default function Gh2EdgePage() {
  return (
    <>
      <PageHero {...hero} image="consultation">
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="#join" variant="light">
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

      <section id="how-it-works" className="section-space bg-paper">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Eyebrow className="mb-4 text-cobalt">The program</Eyebrow>
              <h2 className="heading">{steps.heading}</h2>
              <p className="body-large mt-6 max-w-md text-muted">{steps.intro}</p>
            </div>
          </div>
          <ol role="list" className="lg:col-span-7">
            {steps.items.map(({ title, when, text }, index) => (
              <li
                key={title}
                className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-line py-9 first:border-t-0 first:pt-0 sm:grid-cols-[5rem_1fr]"
              >
                <span className="font-heading text-5xl leading-none tracking-tight text-cobalt sm:text-6xl">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.12em] text-muted">
                    {when}
                  </p>
                  <h3 className="subheading mt-2">{title}</h3>
                  <p className="mt-3 max-w-lg text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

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
                  ? "bg-white text-ink"
                  : index === 3
                    ? "bg-cobalt text-white"
                    : "bg-white/[0.06] text-white";
              const muted = index === 0 ? "text-muted" : "text-white/70";
              return (
                <li
                  key={title}
                  className={`flex min-h-56 flex-col justify-between rounded-[1.75rem] p-7 sm:p-9 ${span} ${tone}`}
                >
                  <span className={`text-sm ${muted}`}>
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
            <Eyebrow className="mb-4 text-cobalt">Audience</Eyebrow>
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
            <Eyebrow className="mb-4 text-cobalt">Questions</Eyebrow>
            <h2 className="heading mb-8">Before you join</h2>
            <Accordion items={topics} headingAs="h3" />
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
