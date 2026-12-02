import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(): Promise<Post[]> {
  // Bài có pubDate trong tương lai sẽ tự xuất hiện ở lần build sau ngày đó (cron chạy mỗi sáng).
  // Ngày đăng hiểu theo giờ Việt Nam (UTC+7)
  const now = Date.now() + 7 * 3600 * 1000;
  const posts = await getCollection('posts', ({ data }) => !data.draft && data.pubDate.valueOf() <= now);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function readingTime(body: string | undefined): number {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function relatedPosts(current: Post, all: Post[], limit = 3): Post[] {
  const score = (p: Post) =>
    (p.data.category === current.data.category ? 2 : 0) +
    p.data.tags.filter((t) => current.data.tags.includes(t)).length;
  return all
    .filter((p) => p.id !== current.id)
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s || b.p.data.pubDate.valueOf() - a.p.data.pubDate.valueOf())
    .slice(0, limit)
    .map((x) => x.p);
}

export function pexels(id: number, w = 1200, h?: number): string {
  const base = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  return h ? `${base}&h=${h}&fit=crop` : base;
}
