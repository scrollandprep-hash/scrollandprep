import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every article and visual lives in src/content/posts as a Markdown file.
// The dashboard (/admin) writes these files; you never edit them by hand.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    section: z.enum(['daily', 'prelims', 'mains', 'visuals']),
    paper: z.string().optional(),          // e.g. "GS II · Polity"
    summary: z.string().optional(),
    thumb_label: z.string().optional(),    // short text drawn on the card when there is no image
    image: z.string().optional(),          // /uploads/...
    image_alt: z.string().optional(),
    reel: z.string().optional(),           // Instagram reel link
    exams: z.array(z.string()).default([]), // empty = relevant to every exam
    featured: z.boolean().default(false),  // "Today's top story"
    pinned: z.boolean().default(false),    // show in "Most Saved"
    draft: z.boolean().default(false),
  }),
});

// Privacy Policy, Terms, Grievance Redressal, About...
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { posts, pages };
