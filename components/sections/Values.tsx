import { Container } from "@/components/layout/Container";
import { about } from "@/content/about";
import { ValuesHeadline } from "./ValuesHeadline";

export function Values() {
  const { values } = about;

  return (
    <section aria-labelledby="values-heading" className="section-space bg-mist">
      <Container>
        <ValuesHeadline headline={values.headline} />

        <ul role="list" className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16">
          {values.items.map(({ title, text }) => (
            <li key={title} className="site-card min-w-0 p-6 md:p-7">
              <h3 className="subheading">{title}</h3>
              <p className="mt-3 text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
