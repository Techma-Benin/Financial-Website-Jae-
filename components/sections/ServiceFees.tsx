import { Container } from "@/components/layout/Container";
import { InView } from "@/components/motion/InView";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { serviceFees } from "@/content/services";

export function ServiceFees() {
  return (
    <section
      aria-labelledby="services-fees-title"
      className="section-space bg-night text-white"
    >
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow className="mb-4 text-white/60">{serviceFees.eyebrow}</Eyebrow>
            <h2 className="heading max-w-[14ch]" id="services-fees-title">
              {serviceFees.heading}
            </h2>
          </div>
          <p className="max-w-md text-white/65 md:col-span-5">
            {serviceFees.text}
          </p>
        </div>
        <InView className="mt-16 grid gap-px overflow-hidden rounded-[2rem] bg-white/10 md:grid-cols-3">
          {serviceFees.models.map(({ figure, label, text }, index) => (
            <div
              key={label}
              className="reveal-fade bg-night p-8 sm:p-10"
              style={{ "--d": `${index * 0.12}s` } as React.CSSProperties}
            >
              <p className="font-heading text-[clamp(3.5rem,7vw,6rem)] leading-none tracking-tight">
                {figure}
              </p>
              <p className="mt-8 text-sm font-medium uppercase tracking-[0.12em] text-white/60">
                {label}
              </p>
              <p className="mt-3 text-white/75">{text}</p>
            </div>
          ))}
        </InView>
      </Container>
    </section>
  );
}
