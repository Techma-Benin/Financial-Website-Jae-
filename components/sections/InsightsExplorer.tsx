"use client";

import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { InsightCard } from "@/components/ui/InsightCard";
import { categories, featuredInsightSlug } from "@/content/insights";
import type { InsightMetadata } from "@/lib/insights";

const filters = ["All", ...categories] as const;

export function InsightsExplorer({
  articles,
}: {
  articles: readonly InsightMetadata[];
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const matching = articles.filter(
    ({ category }) => filter === "All" || category === filter,
  );
  const featured = matching.find(({ slug }) => slug === featuredInsightSlug);
  const remaining = matching.filter(({ slug }) => slug !== featured?.slug);

  return (
    <section className="bg-mist py-12 md:py-16" aria-label="Browse insights">
      <Container>
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by category"
        >
          {filters.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
              className="min-h-11 rounded-full border border-muted/80 bg-paper px-4 text-sm font-semibold text-ink transition-colors duration-400 ease-out hover:border-cobalt aria-pressed:border-cobalt aria-pressed:bg-cobalt aria-pressed:text-white"
            >
              {category}
            </button>
          ))}
        </div>

        {featured && <InsightCard article={featured} featured heading="h2" />}
        {remaining.length > 0 && (
          <ul
            role="list"
            className={`grid gap-5 md:grid-cols-3 lg:gap-6 ${featured ? "mt-5 lg:mt-6" : ""}`}
          >
            {remaining.map((article) => (
              <li key={article.slug}>
                <InsightCard article={article} heading="h2" />
              </li>
            ))}
          </ul>
        )}
        <p role="status" className={matching.length ? "sr-only" : "text-muted"}>
          {matching.length
            ? `${matching.length} ${matching.length === 1 ? "article" : "articles"}`
            : "No articles in this category."}
        </p>
      </Container>
    </section>
  );
}
