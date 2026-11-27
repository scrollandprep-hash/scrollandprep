// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Netlify sets URL to the site's main address at build time.
// Set SITE_URL in Netlify if you want to force a specific domain.
const site = process.env.SITE_URL || process.env.URL || 'https://scrollandprep.netlify.app';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') })],
});
