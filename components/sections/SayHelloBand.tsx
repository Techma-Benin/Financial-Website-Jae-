import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Headline } from "@/components/ui/Headline";
import { home } from "@/content/home";
import { site } from "@/content/site";

export function SayHelloBand() {
  const band = home.band;

  return (
    <section
      id="say-hello-band"
      aria-labelledby="say-hello-heading"
      className="bg-paper py-6 sm:py-10"
    >
      <Container>
        <div className="mesh rounded-[2rem] px-6 py-24 text-center sm:py-32">
          <div className="mesh-shade" aria-hidden="true" />
          <Headline
            as="h2"
            id="say-hello-heading"
            text={band.headline}
            className="heading mx-auto max-w-[17ch] text-[clamp(2.25rem,5.2vw,4.5rem)]"
          />
          <p className="mx-auto mt-6 max-w-md text-lg text-white/75">
            {band.text}
          </p>
          <ButtonLink href={site.hello.href} variant="light" className="mt-9">
            {band.button}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
