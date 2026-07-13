// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Update this once the site is deployed (used for canonical URLs, sitemap, OG).
const SITE = process.env.SITE_URL || 'https://avinash-portfolio.vercel.app';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  // Static by default. The counter endpoint opts into on-demand rendering
  // via `export const prerender = false`, served as a Vercel function.
  output: 'static',
  // Vercel Analytics is added via the <Analytics /> component in BaseLayout
  // (cookie-free, zero-config) rather than the adapter option.
  adapter: vercel(),
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap(),
  ],
});
