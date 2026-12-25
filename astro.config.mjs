import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The deploy workflow sets both of these from the repository's GitHub Pages settings,
// so the site works at username.github.io/repo and at a custom domain without edits here.
const site = process.env.SITE_URL || 'https://ecdcville.org';
const base = process.env.BASE_PATH || '/';
const prefix = base.replace(/\/$/, '');

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Addresses used by the old Site.pro website.
  redirects: {
    '/Page-2': `${prefix}/about/`,
    '/Page-3': `${prefix}/schedule/`,
    '/Page-4': `${prefix}/contacts/`,
    '/Page-5': `${prefix}/directions/`,
  },
});
