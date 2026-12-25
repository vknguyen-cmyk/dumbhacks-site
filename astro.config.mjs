import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set this to the real domain before deploying, for canonical and Open Graph links.
  site: 'https://dumbhacks.example',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    routing: { prefixDefaultLocale: false },
  },
});
