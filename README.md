# Academia de Música Prodigios

Sitio web de la academia, publicado en https://lqueanin.github.io/prodigios4/.
Está hecho con **Astro**: genera HTML estático real en cada página, con las mismas URL (`cursos.html`, `contacto.html`…).

## Uso

```bash
npm install
npm run dev      # http://localhost:4321/prodigios4/
npm run build    # genera dist/
```

Cada push a `main` compila y publica el sitio con GitHub Actions (`.github/workflows/deploy.yml`).

## Estructura

- `src/data/academia.ts`: todo el contenido (cursos, docentes, galería, contacto). Para editar textos, se cambia aquí.
- `src/components/`: header, footer, selector de cursos, método, docentes, galería y cierre.
- `src/pages/`: las 6 páginas.
- `src/styles/global.css`: paleta, tipografía y animaciones base.
- `src/assets/fotos/`: fotografías separadas de las hojas 2×2 originales, con el mismo encuadre. Astro las convierte a WebP en varios tamaños al compilar.

## Pendiente (contenido que el sitio no tiene)

Horarios, precios, clase de prueba y testimonios autorizados. La sección de testimonios se quitó hasta que existan.
