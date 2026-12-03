import type { APIRoute } from 'astro';
import { getPosts } from '../utils';
import { CATEGORIES, AUTHOR } from '../consts';

// Một sitemap duy nhất chứa mọi URL đang hiển thị: trang chủ, trang tĩnh,
// chuyên mục, tác giả và toàn bộ bài viết đã đến ngày đăng (bài hẹn giờ tự được thêm khi build hằng ngày).
export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const day = (d: Date) => d.toISOString().slice(0, 10);
  const latest = posts.length
    ? day(new Date(Math.max(...posts.map((p) => (p.data.updatedDate ?? p.data.pubDate).valueOf()))))
    : day(new Date());

  const urls: { loc: string; lastmod: string }[] = [
    { loc: '/', lastmod: latest },
    { loc: '/gioi-thieu/', lastmod: latest },
    { loc: `/tac-gia/${AUTHOR.slug}/`, lastmod: latest },
    ...Object.keys(CATEGORIES).map((cat) => {
      const inCat = posts.filter((p) => p.data.category === cat);
      const lm = inCat.length
        ? day(new Date(Math.max(...inCat.map((p) => (p.data.updatedDate ?? p.data.pubDate).valueOf()))))
        : latest;
      return { loc: `/chuyen-muc/${cat}/`, lastmod: lm };
    }),
    ...posts.map((p) => ({
      loc: `/bai-viet/${p.id}/`,
      lastmod: day(p.data.updatedDate ?? p.data.pubDate),
    })),
  ];

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map((u) => `  <url><loc>${new URL(u.loc, site).href}</loc><lastmod>${u.lastmod}</lastmod></url>`)
      .join('\n') +
    `\n</urlset>\n`;

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
