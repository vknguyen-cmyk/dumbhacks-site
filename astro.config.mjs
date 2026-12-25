import { defineConfig } from 'astro/config';

export default defineConfig({
  // Hosted on GitHub Pages. With a custom domain later: set site to it and remove base.
  site: 'https://vknguyen-cmyk.github.io',
  base: '/dumbhacks-site',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    routing: { prefixDefaultLocale: false },
  },
});
