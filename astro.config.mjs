// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` when the custom domain is connected on Netlify.
export default defineConfig({
  site: 'https://buildwithsam.netlify.app',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !/\/(thanks|og)\/?$/.test(page),
    }),
  ],
});
