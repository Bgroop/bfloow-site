// @ts-check
import { defineConfig } from 'astro/config';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE_URL = 'https://bfloow.com';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'viewport',
  },
  build: {
    inlineStylesheets: 'auto',
    assets: '_assets',
  },
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssCodeSplit: true,
      minify: 'esbuild',
      cssMinify: 'lightningcss',
      reportCompressedSize: false,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/growth'),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      serialize: (item) => {
        if (item.url === `${SITE_URL}/` || item.url === SITE_URL) {
          return {
            ...item,
            priority: 1.0,
            changefreq: ChangeFreqEnum.DAILY,
          };
        }
        return item;
      },
    }),
  ],
});
