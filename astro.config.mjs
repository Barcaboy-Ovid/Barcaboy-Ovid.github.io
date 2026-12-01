import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
// For the special root repository Barcaboy-Ovid.github.io
export default defineConfig({
  site: 'https://barcaboy-ovid.github.io',
  output: 'static',
  integrations: [react()]
});
