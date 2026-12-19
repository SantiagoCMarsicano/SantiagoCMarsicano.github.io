import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://santiagocmarsicano.github.io',
  output: 'static',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  devToolbar: { enabled: false },
});
