import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: Markdown/MDX files in src/content/blog/. The filename becomes the URL.
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// Drafts show up in `npm run dev` but are left out of the built site.
			draft: z.boolean().default(false),
		}),
});

// Portfolio projects: Markdown/MDX files in src/content/projects/.
const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			tags: z.array(z.string()).default([]),
			url: z.url().optional(), // live site / demo
			repo: z.url().optional(), // source code
			heroImage: z.optional(image()),
			featured: z.boolean().default(false), // listed on the home page
			draft: z.boolean().default(false),
		}),
});

export const collections = { blog, projects };
