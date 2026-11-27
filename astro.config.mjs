import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { isIndexablePath } from './src/data/indexing.mjs';

const site = process.env.SITE_URL;

export default defineConfig({
  output: 'static',
  site,
  integrations: site ? [sitemap({ filter: url => isIndexablePath(new URL(url).pathname) })] : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
