import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // Load Markdown and MDX files in the `src/content/posts/` directory.
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      // Transform string to Date object
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      heroImage: z.optional(image()),
      focusEffect: z.literal('scroll-dark').optional(),
      marginNotes: z.boolean().default(false),
      category: z.string().optional(),
      homeFeatured: z.boolean().default(false),
      homeHeroOrder: z.number().int().positive().optional(),
      homeOrder: z.number().int().positive().optional(),
      tags: z.array(z.string().min(1)).default([]),
      series: z.string().min(1).optional(),
      editorialWeight: z.number().min(0).max(100).default(0),
      editorialLayout: z.enum(['auto', 'image', 'text', 'wide', 'portrait']).default('auto'),
      coverAlt: z.string().optional(),
      coverCaption: z.string().optional(),
      coverPosition: z.enum(['center', 'left', 'right', 'top', 'bottom']).default('center'),
      sample: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { posts };
