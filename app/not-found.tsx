import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Headline } from "@/components/ui/Headline";
import { missing } from "@/content/not-found";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <section className="page-hero" aria-labelledby="not-found-title">
      <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-8">
          <Headline
            as="h1"
            id="not-found-title"
            text={missing.headline}
            className="display max-w-[16ch]"
          />
          <p className="body-large mt-6 text-muted">{missing.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/">{missing.home}</ButtonLink>
            <ButtonLink href={site.hello.href} variant="secondary">
              {missing.hello}
            </ButtonLink>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="grid min-h-48 place-items-center rounded-card border border-line bg-mist px-5 py-10 md:col-span-4 md:min-h-72"
        >
          <span className="font-serif text-[clamp(5rem,13vw,12rem)] italic leading-none tracking-tight text-cobalt">
            404
          </span>
        </div>
      </Container>
    </section>
  );
}
