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
          <ButtonLink href="#how-it-works" variant="glass">
            See how it works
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
        <Container>
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="heading md:col-span-7">{steps.heading}</h2>
            <p className="body-large text-muted md:col-span-5">{steps.intro}</p>
          </div>
          <ol role="list" className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.items.map(({ title, when, text }, index) => (
              <li
                key={title}
                className="flex flex-col rounded-[1.5rem] border border-line bg-white p-6"
              >
                <span className="text-sm text-muted">
                  {String(index + 1).padStart(2, "0")} · {when}
                </span>
                <h3 className="subheading mt-8">{title}</h3>
                <p className="mt-3 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-space bg-mist">
        <Container>
          <h2 className="heading max-w-[14ch]">{included.heading}</h2>
          <ul role="list" className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {included.items.map(({ title, text }) => (
              <li key={title} className="bg-paper p-7 sm:p-9">
                <h3 className="subheading">{title}</h3>
                <p className="mt-3 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-space bg-paper">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-4 text-cobalt">Audience</Eyebrow>
            <h2 className="heading">{audience.heading}</h2>
          </div>
          <ul role="list" className="grid gap-4 lg:col-span-7">
            {audience.items.map(({ title, text }) => (
              <li key={title} className="rounded-[1.5rem] border border-line bg-white p-7">
                <h3 className="subheading">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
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
            <div className="mesh rounded-[2rem] p-7 sm:p-10">
              <div className="mesh-shade" aria-hidden="true" />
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
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
