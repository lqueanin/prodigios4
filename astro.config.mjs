// @ts-check
import { defineConfig } from 'astro/config';

// Sitio estático: cada página se genera como HTML real (cursos.html, nosotros.html…)
// para conservar las mismas URL del sitio actual.
export default defineConfig({
  // Publicado en GitHub Pages: https://lqueanin.github.io/prodigios4/
  site: 'https://lqueanin.github.io',
  base: '/prodigios4',
  build: { format: 'file' },
  image: { layout: 'constrained' },
  devToolbar: { enabled: false }
});
