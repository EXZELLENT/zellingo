// robots.txt, with the sitemap address built from `site` and `base` (see astro.config.mjs).
// Note: crawlers only read robots.txt at the root of a host. While the site lives at
// exzellent.github.io/zellingo/ this file is not at the root; it takes effect once zellingo.com is connected.
import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/sitemap-index.xml`, site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
