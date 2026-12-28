import { defineCollection, z } from 'astro:content';

const legalCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    lastUpdated: z.string(),
    locale: z.enum(['ar', 'en']),
  }),
});

const releasesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    version: z.string(),
    releaseDate: z.string(),
    title: z.string(),
    locale: z.enum(['ar', 'en']),
    highlights: z.array(z.string()),
  }),
});

export const collections = {
  legal: legalCollection,
  releases: releasesCollection,
};
