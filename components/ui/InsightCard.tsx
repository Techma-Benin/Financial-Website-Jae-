import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { InsightMetadata } from "@/lib/insights";

export function InsightCard({
  article,
  featured = false,
  heading: Heading,
}: {
  article: InsightMetadata;
  featured?: boolean;
  heading: "h2" | "h3";
}) {
  const { slug, title, category, excerpt, image } = article;

  return (
    <Link
      prefetch={false}
      href={`/insights/${slug}`}
      className="group site-card site-card-link h-full overflow-hidden"
    >
      <div className={featured ? "grid md:grid-cols-2" : undefined}>
        <div
          className={`relative overflow-hidden bg-mist ${featured ? "aspect-[16/10] md:aspect-auto md:min-h-96" : "aspect-[16/10]"}`}
        >
          <Image
            src={`/images/${image}.webp`}
            alt=""
            fill
            sizes={
              featured
                ? "(min-width: 1460px) 620px, (min-width: 768px) 46vw, 92vw"
                : "(min-width: 1376px) 408px, (min-width: 768px) 30vw, 92vw"
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 group-focus-visible:scale-105"
          />
        </div>
        <div
          className={
            featured ? "self-center p-6 md:p-10 lg:p-14" : "p-5 md:p-6"
          }
        >
          <Eyebrow className="mb-3 text-cobalt">{category}</Eyebrow>
          <div className="flex items-start justify-between gap-3">
            <Heading className={featured ? "heading" : "subheading"}>
              {title}
            </Heading>
            <ArrowUpRight
              aria-hidden
              size={21}
              className="mt-0.5 shrink-0 text-cobalt"
            />
          </div>
          <p
            className={
              featured
                ? "mt-4 text-muted"
                : "mt-3 text-sm leading-relaxed text-muted"
            }
          >
            {excerpt}
          </p>
        </div>
      </div>
    </Link>
  );
}
