// Mapa del sitio para buscadores: incluye todas las páginas del menú.
import { paginas } from '../data/academia';
import { url } from '../data/seo';
export const GET = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paginas.map((p) => `  <url><loc>${url(p.href)}</loc></url>`).join('\n')}\n</urlset>\n`,
  { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
);
