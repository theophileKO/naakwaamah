import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.naakwaamah.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
