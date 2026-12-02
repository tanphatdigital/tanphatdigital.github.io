// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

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
  },
  build: { format: 'directory' },
});
