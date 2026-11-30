import { Container } from "@/components/layout/Container";
import { serviceFees } from "@/content/services";

export function ServiceFees() {
  return (
    <section
      aria-labelledby="services-fees-title"
      className="section-space bg-mist"
    >
      <Container className="grid gap-5 md:grid-cols-12 md:items-baseline">
        <h2 className="heading md:col-span-5" id="services-fees-title">
          {serviceFees.heading}
        </h2>
        <p className="body-large max-w-2xl text-muted md:col-span-7">
          {serviceFees.text}
        </p>
      </Container>
    </section>
  );
}
