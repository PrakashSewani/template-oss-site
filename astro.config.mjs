// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import product from './product.config.json' with { type: 'json' };

// Static output. Cloudflare serves ./dist through Workers static assets (see wrangler.jsonc).
// No adapter is needed until the site genuinely requires server-side rendering.
export default defineConfig({
  site: product.siteUrl,
  integrations: [sitemap()],
  build: { format: 'directory' },
});
