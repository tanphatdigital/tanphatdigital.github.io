// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

// Bài hẹn giờ: tìm các bài đã đến ngày đăng (theo giờ Việt Nam, UTC+7)
const POSTS_DIR = './src/content/posts';
const now = Date.now() + 7 * 3600 * 1000;
const published = new Set(
  fs.readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .filter((f) => {
      const src = fs.readFileSync(path.join(POSTS_DIR, f), 'utf8');
      const m = src.match(/^pubDate:\s*(\S+)/m);
      const draft = /^draft:\s*true/m.test(src);
      return m && !draft && new Date(m[1]).valueOf() <= now;
    })
    .map((f) => f.replace(/\.md$/, '')),
);

// Liên kết tới bài chưa đăng sẽ hiển thị dạng chữ thường, tự thành link khi bài được đăng.
function rehypeHideUnpublishedLinks() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      if (child.type === 'element' && child.tagName === 'a') {
        const href = String(child.properties?.href ?? '');
        const m = href.match(/^\/bai-viet\/([^/#?]+)\/?/);
        if (m && !published.has(m[1])) {
          return { type: 'element', tagName: 'span', properties: {}, children: child.children };
        }
      }
      walk(child);
      return child;
    });
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: 'https://tanphatdigital.github.io',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/tag/'),
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark' },
    rehypePlugins: [rehypeHideUnpublishedLinks],
  },
  build: { format: 'directory' },
});
