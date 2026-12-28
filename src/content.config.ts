import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const faqs = z.array(z.object({ question: z.string(), answer: z.string() })).default([]);

const services = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    line: z.string(),
    seoTitle: z.string().max(62),
    seoDescription: z.string().max(165),
    order: z.number(),
    fits: z.array(z.string()),
    gets: z.array(z.string()),
    stack: z.string(),
    projects: z.array(z.string()).default([]),
    faqs,
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['propio', 'cliente']),
    status: z.string(),
    line: z.string(),
    seoTitle: z.string().max(62),
    seoDescription: z.string().max(165),
    /** Colores de su tarjeta. */
    bg: z.string(),
    fg: z.string().default('#17151f'),
    dot: z.string().default('#1f9d61'),
    /** Dibujo de la tarjeta. */
    art: z.enum(['gestor', 'kumalio', 'ssoma', 'web', 'checklist', 'presupuesto', 'captura']),
    shot: z.object({ src: z.string(), width: z.number(), height: z.number(), alt: z.string() }).optional(),
    url: z.string().url().optional(),
    urlLabel: z.string().optional(),
    /** Ficha en Google Play. */
    play: z.string().url().optional(),
    cta: z.string().optional(),
    ctaMessage: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number(),
    points: z.array(z.object({ t: z.string(), d: z.string() })),
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    stack: z.string(),
    website: z.boolean().default(false),
    faqs,
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(62),
    description: z.string().max(165),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    relatedServiceSlug: z.string().optional(),
  }),
});

export const collections = { services, projects, blog };
