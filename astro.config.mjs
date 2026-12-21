import { defineConfig } from 'astro/config';
import { searchFiles } from './search-files.mjs';
const site = 'https://santiagocmarsicano.github.io';

export default defineConfig({
  site,
  integrations: [searchFiles(site)],
  output: 'static',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  devToolbar: { enabled: false },
});
