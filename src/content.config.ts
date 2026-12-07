import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Text that can differ per lens. Only `neutral` is required; a lens without its own text falls back to it. */
const perLens = z.object({
  neutral: z.string(),
  product: z.string().optional(),
  engineering: z.string().optional(),
});

const diagram = z.object({
  title: z.string(),
  /** Which lens shows this diagram. `both` shows it everywhere. Product = warm colors, engineering = cool. */
  lens: z.enum(['product', 'engineering', 'both']),
  steps: z.array(z.object({ label: z.string(), text: z.string() })).min(2),
});

const photo = z.object({
  /** Path under /public, e.g. /photos/akamai/team.jpg. Leave empty to show a placeholder. */
  src: z.string().default(''),
  alt: z.string(),
  /** Short handwritten note shown next to the photo. */
  note: z.string().optional(),
});

const entries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entries' }),
  schema: z.object({
    kind: z.enum(['role', 'project']),
    /** Lower numbers appear first. */
    order: z.number(),
    company: z.string(),
    role: z.string(),
    dates: z.string(),
    location: z.string().optional(),
    link: z.object({ label: z.string(), href: z.url() }).optional(),
    stack: z.array(z.string()).default([]),
    headline: perLens,
    writeup: perLens,
    diagrams: z.array(diagram).default([]),
    photos: z.array(photo).default([]),
  }),
});

const profile = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/profile' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    location: z.string(),
    photo: z.string().default(''),
    about: perLens,
    contact: z.object({
      linkedin: z.url(),
      github: z.url(),
    }),
    repo: z.url(),
  }),
});

export const collections = { entries, profile };
