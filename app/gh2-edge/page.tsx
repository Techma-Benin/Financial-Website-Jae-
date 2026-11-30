import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { Accordion } from "@/components/ui/Accordion";
import { gh2Edge } from "@/content/gh2-edge";
import { pageMetadata } from "@/lib/metadata";
import { submitContact } from "../say-hello/actions";
import styles from "./hero.module.css";

const { hero, topics } = gh2Edge;

export const metadata = pageMetadata({ ...hero, path: "/gh2-edge" });

export default function Gh2EdgePage() {
  return (
    <>
      <PageHero {...hero} className={styles.hero} />
      <section className="section-space">
        <Container className="grid items-start gap-9 md:grid-cols-12 md:gap-x-8 lg:gap-x-12">
          <div className="min-w-0 md:col-span-6">
            <Accordion items={topics} headingAs="h2" />
          </div>
          <div className="min-w-0 md:col-span-6">
            <ContactForm
              mode="gh2-edge"
              submitAction={submitContact.bind(null, "gh2-edge")}
            />
          </div>
        </Container>
      </section>
    </>
  );
}
