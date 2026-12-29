import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    lastUpdated: z.string(),
    locale: z.enum(['ar', 'en']),
  }),
});

const releases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/releases' }),
  schema: z.object({
    version: z.string(),
    releaseDate: z.string(),
    title: z.string(),
    locale: z.enum(['ar', 'en']),
    highlights: z.array(z.string()),
  }),
});

export const collections = { legal, releases };
