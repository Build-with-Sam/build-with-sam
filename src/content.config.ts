import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const categoryId = z.enum([
  'ai-receptionist',
  'crm-lead-capture',
  'follow-up-tracking',
  'ecommerce',
  'inventory',
  'operations-reporting',
]);

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

// Case studies: one Markdown file each in src/content/work/.
const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    headline: z.string(), // outcome-first headline shown on the page
    summary: z.string(), // one or two sentences for cards and meta description
    tier: z.enum(['client', 'sanitized', 'demo']),
    category: categoryId,
    industry: z.string(),
    order: z.number().default(99),
    featured: z.boolean().default(false),
    stack: z.array(z.string()),
    problem: z.string(),
    result: z.string(),
    cover: z.object({ src: z.string(), alt: z.string() }),
    trace: z.array(z.object({ label: z.string(), detail: z.string() })),
    evidence: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string() }))
      .default([]),
    faq,
    cta: z.string().default('Have a workflow like this?'),
  }),
});

// Industry landing pages: src/content/solutions/.
const solutions = defineCollection({
  loader: glob({ base: './src/content/solutions', pattern: '*.md' }),
  schema: z.object({
    navLabel: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    eyebrow: z.string(),
    headline: z.string(),
    intro: z.string(),
    leaks: z.array(z.object({ title: z.string(), text: z.string() })),
    categories: z.array(categoryId),
    excludeItems: z.array(z.string()).default([]), // library codes not relevant to this audience
    flagship: z.enum(['receptionist', 'library']).default('library'),
    flagshipItem: z.string().optional(), // library code, e.g. CC-03
    flagshipTitle: z.string(),
    flagshipText: z.string(),
    calculator: z.boolean().default(false),
    whatsappText: z.string(),
    ctaHeadline: z.string(),
    faq,
  }),
});

// Systems Library: generated from the Google Sheet by scripts/sync-library.py.
const library = defineCollection({
  loader: file('src/data/library.json'),
  schema: z.object({
    code: z.string(),
    kind: z.enum(['n8n', 'claude-code']),
    category: categoryId,
    title: z.string(),
    problem: z.string(),
    flow: z.array(z.string()),
    flowText: z.string(),
    claudeRole: z.string().optional(),
    tools: z.array(z.string()),
    related: z.array(z.string()).optional(),
    origin: z.enum(['own', 'community']).default('own'),
    hidden: z.boolean().optional(),
    images: z.object({
      diagram: z.string().nullable().optional(),
      code: z.string().nullable().optional(),
      run: z.string().nullable().optional(),
    }),
  }),
});

export const collections = { work, solutions, library };
