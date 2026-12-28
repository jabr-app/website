import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Zero-runtime static output for Cloudflare Pages ($0 unlimited static bandwidth)
  output: 'static',
  // Replace with your production custom domain or *.pages.dev URL before launch
  site: 'https://jabr-app.pages.dev',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'ar',
        locales: {
          ar: 'ar',
          en: 'en',
        },
      },
    }),
  ],
});
