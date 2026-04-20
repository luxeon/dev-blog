import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://example.com',
  integrations: [sitemap(), mdx()],
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
