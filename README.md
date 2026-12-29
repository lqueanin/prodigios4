# Academia de Música Prodigios

Sitio web de la academia, publicado en Cloudflare desde la rama `main`.
Está hecho con **Astro**: genera HTML estático real en cada página, con las mismas URL (`cursos.html`, `contacto.html`…).

## Uso

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

Cada push a `main` lo compila y publica Cloudflare en el Worker `prodigios4`:

- Comando de compilación: `npm run build`
- Comando de despliegue: `npx wrangler deploy`, que sube `dist/` según `wrangler.jsonc`
- Versión de Node: la de `.node-version` (22)

## Estructura

- `src/data/academia.ts`: todo el contenido (cursos, precios, director, docentes, galería, contacto). Para editar textos, se cambia aquí.
- `src/data/medicion.ts`: ID de Google Analytics 4 y eventos (`clic_whatsapp`, `consulta_formulario`). Sin ID no se mide nada.
- `src/data/seo.ts`: datos estructurados para Google; se arman solos con el contenido.
- `src/components/Marca.astro`: logo del encabezado y el pie; las letras están en `src/assets/marca/`.
- `public/`: logo, ícono, vista previa al compartir (`vista-previa.jpg`), `robots.txt` y caché.
- `src/components/`: header, footer, selector de cursos, método, docentes, galería y cierre.
- `src/pages/`: las 6 páginas del menú, más privacidad y 404.
- `src/styles/global.css`: paleta, tipografía y animaciones base.
- `src/assets/fotos/`: fotografías separadas de las hojas 2×2 originales, con el mismo encuadre. Astro las convierte a WebP en varios tamaños al compilar.

## Pendiente (contenido que el sitio no tiene)

Fotos reales de los cursos nuevos (las de guitarra eléctrica, requinto, ukelele, viola y violoncelo son generadas con IA) y testimonios autorizados. La sección de testimonios se quitó hasta que existan.
