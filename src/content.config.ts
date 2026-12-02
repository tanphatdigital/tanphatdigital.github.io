import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // Thẻ title riêng cho SEO (nếu khác H1). Không gắn hậu tố thương hiệu.
    seoTitle: z.string().optional(),
    description: z.string().max(200),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['cong-nghe-web', 'seo', 'crm-dashboard', 'geo']),
    tags: z.array(z.string()).default([]),
    // Từ khóa chính và từ khóa phụ của bài (phục vụ theo dõi SEO nội bộ và schema keywords)
    mainKeyword: z.string().optional(),
    secondaryKeywords: z.array(z.string()).default([]),
    service: z
      .enum(['web', 'seo', 'maintain', 'contact', 'crm', 'geo', 'seoTotal', 'maps', 'landing', 'ecommerce', 'speed', 'wordpress', 'uiux', 'content', 'enterprise'])
      .default('contact'),
    // Ảnh bìa từ Pexels (giấy phép Pexels, dùng miễn phí): id + slug trang ảnh để ghi nguồn
    cover: z.object({ id: z.number(), slug: z.string(), alt: z.string() }).optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
