import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import { cache } from "react";
import { z } from "zod";
import {
  categories,
  featuredInsightSlug,
  insightImageDescriptions,
} from "@/content/insights";

const frontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  excerpt: z.string().min(1),
  category: z.enum(categories),
  date: z.iso.date(),
  readingTime: z.number().int().positive(),
  image: z.custom<keyof typeof insightImageDescriptions>(
    (value) =>
      typeof value === "string" &&
      Object.hasOwn(insightImageDescriptions, value),
  ),
});

export type InsightMetadata = z.infer<typeof frontmatterSchema>;

const directory = join(process.cwd(), "content", "insights");

export const getInsights = cache(async () => {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = entries.filter(
    (entry) => entry.isFile() && entry.name.endsWith(".mdx"),
  );
  const articles = await Promise.all(
    files.map(async ({ name }) => {
      const source = await readFile(join(directory, name), "utf8");
      const { frontmatter, content } = await compileMDX({
        source,
        options: { parseFrontmatter: true },
        components: {
          a: ({ href, ...props }) =>
            href ? (
              <Link prefetch={false} href={href} {...props} />
            ) : (
              <a {...props} />
            ),
        },
      });
      const result = frontmatterSchema.safeParse(frontmatter);
      if (!result.success) {
        throw new Error(`Invalid insights frontmatter in ${name}`, {
          cause: result.error,
        });
      }
      if (result.data.slug !== name.slice(0, -4)) {
        throw new Error(`Insight slug must match its MDX filename: ${name}`);
      }
      return { metadata: result.data, content };
    }),
  );

  return articles.sort(
    (a, b) =>
      b.metadata.date.localeCompare(a.metadata.date) ||
      Number(b.metadata.slug === featuredInsightSlug) -
        Number(a.metadata.slug === featuredInsightSlug) ||
      a.metadata.title.localeCompare(b.metadata.title),
  );
});
