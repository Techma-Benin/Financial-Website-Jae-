import { Container } from "@/components/layout/Container";
import { Accordion, type AccordionItem } from "@/components/ui/Accordion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import { faq } from "@/content/faq";
import { home } from "@/content/home";

const homeQuestions = faq.slice(0, 6);

type FaqProps = {
  items?: readonly AccordionItem[];
};

export function Faq({ items = homeQuestions }: FaqProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="section-space bg-paper"
    >
      <Container className="grid gap-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <Eyebrow className="mb-4 text-gold-ink">{home.faq.eyebrow}</Eyebrow>
          <Headline
            id="faq-title"
            className="heading max-w-[11ch]"
            text={home.faq.headline}
          />
        </div>
        <div className="min-w-0 md:col-span-7">
          <Accordion items={items} previewOnHover />
        </div>
      </Container>
    </section>
  );
}
