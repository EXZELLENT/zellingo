// The journal: Markdown files in src/content/journal/<language>/. One file per post and language.
// `key` joins the German and English version of the same post; the file name is the address.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journal = defineCollection({
  loader: glob({ pattern: '{de,en}/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    key: z.string(),
  }),
});

export const collections = { journal };
