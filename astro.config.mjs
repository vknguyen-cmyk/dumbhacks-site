import { defineConfig } from 'astro/config';

export default defineConfig({
  // Hosted on Netlify at the site root. If it ever moves under a subpath, add `base`.
  site: 'https://dumbhacks.org',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    routing: { prefixDefaultLocale: false },
  },
});
