import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.postcodelite.com',
  publicDir: './mirror',
  output: 'static',
  trailingSlash: 'never'
});
