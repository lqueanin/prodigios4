// @ts-check
import { defineConfig } from 'astro/config';

// Sitio estático: cada página se genera como HTML real (cursos.html, nosotros.html…)
// para conservar las mismas URL del sitio actual.
export default defineConfig({
  site: 'https://academiaprodigios.pe',
  build: { format: 'file' },
  image: { layout: 'constrained' },
  devToolbar: { enabled: false }
});
