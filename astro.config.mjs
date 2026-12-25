import { defineConfig } from 'astro/config';

export default defineConfig({
  // Hosted on GitHub Pages at the custom domain root. If it ever moves under a subpath, add `base`.
  site: 'https://dumbhacks.org',
  i18n: {
    defaultLocale: 'vi',
    locales: ['vi', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
