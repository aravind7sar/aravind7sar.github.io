import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://aravind7sar.github.io',
  output: 'static',
  // Built files are committed to /docs and served by GitHub Pages.
  outDir: './docs',
});
