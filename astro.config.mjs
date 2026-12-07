import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// VICE CAPITAL: the Leonida field manual, multipage (PLAN-MULTIPAGE.md,
// Architecture A on Astro SSG). Static HTML per page, zero JS by
// default, deployed by Cloudflare Pages from the preview/production
// branch with `npm run build` into dist.
export default defineConfig({
  site: 'https://gta6.wxza.net',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
