import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const publications = defineCollection({
  loader: glob({ base: './src/content/publications', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    topic: z.string(),
    readingTime: z.number().int().positive(),
    heroPick: z.boolean().default(false),
    order: z.number().int(),
  }),
});

export const collections = { publications };
