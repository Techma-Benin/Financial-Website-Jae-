import Image from "next/image";
import Link from "next/link";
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
  const { slug, title, image } = article;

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
        <Heading
          className={
            featured
              ? "heading self-center p-6 md:p-10 lg:p-14"
              : "subheading p-5 md:p-6"
          }
        >
          {title}
        </Heading>
      </div>
    </Link>
  );
}
