import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Headline } from "@/components/ui/Headline";
import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";
import { getInsights } from "@/lib/insights";
import { InsightsRowMotion } from "./InsightsRowMotion";
import styles from "./InsightsRow.module.css";

export async function InsightsRow() {
  const { insights } = home;
  const articles = (await getInsights()).slice(0, 3);

  return (
    <InsightsRowMotion>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <div>
            <Eyebrow className="mb-5 text-gold-ink">{insights.eyebrow}</Eyebrow>
            <Headline
              id="insights-heading"
              text={insights.headline}
              className="heading"
            />
            <p className="body-large mt-4 text-muted">{insights.intro}</p>
          </div>
          <ButtonLink href="/insights" variant="secondary">
            {insights.link}
          </ButtonLink>
        </div>
      </Container>

      <ul role="list" className={styles.cards} data-insights-cards>
        {articles.map(({ metadata: { slug, title, image } }) => (
          <li key={slug} className={styles.card}>
            <Link
              prefetch={false}
              href={`/insights/${slug}`}
              className={styles.link}
            >
              <Image
                src={`/images/${image}.webp`}
                alt=""
                fill
                sizes="(min-width: 768px) 55vw, 90vw"
                className="object-cover"
              />
              <h3 className={`subheading ${styles.title}`}>{title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </InsightsRowMotion>
  );
}
