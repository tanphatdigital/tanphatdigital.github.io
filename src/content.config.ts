import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // Thẻ title riêng cho SEO (nếu khác H1). Không gắn hậu tố thương hiệu.
    seoTitle: z.string().optional(),
    description: z.string().max(170),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['cong-nghe-web', 'seo']),
    tags: z.array(z.string()).default([]),
    service: z.enum(['web', 'seo', 'maintain', 'contact']).default('contact'),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
