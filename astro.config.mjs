import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Until the custom domain is connected, the site is served at exzellent.github.io/<repo>.
// The deploy workflow sets PAGES_BASE; locally it is '/'. Always build links with import.meta.env.BASE_URL.
export default defineConfig({
  site: process.env.PAGES_SITE ?? 'https://exzellent.github.io',
  base: process.env.PAGES_BASE ?? '/',
  // Writes sitemap-index.xml and sitemap-0.xml into the build, with `site` + `base` in every address.
  integrations: [sitemap()],
  // Keep fonts as files (never inlined into the CSS) so the stylesheet stays small.
  vite: { build: { assetsInlineLimit: 0 } },
  i18n: { defaultLocale: 'de', locales: ['de', 'en'], routing: { prefixDefaultLocale: false } },
});
