// Medición con Google Analytics 4: visitas, clics en WhatsApp y consultas del formulario.
// ID de la propiedad (empieza con G-). Vacío = no se mide ni se carga nada de Google.
export const GA4: string = 'G-DT8JC3YK26';

// Solo se mide el sitio publicado: ni `npm run dev` ni las vistas previas de Cloudflare ensucian los datos.
const DOMINIOS = ['academiaprodigios.pe', 'www.academiaprodigios.pe'];
const CLAVE = 'prodigios-sin-medicion';

declare global { interface Window { dataLayer?: unknown[] } }

// Google exige recibir el objeto `arguments` tal cual, no un arreglo.
function gtag(..._: unknown[]) { (window.dataLayer ??= []).push(arguments); }

// El navegador puede bloquear localStorage; en ese caso se toma como "sin preferencia".
export const medicionDesactivada = () => { try { return localStorage.getItem(CLAVE) === '1'; } catch { return false; } };
export const desactivarMedicion = (si: boolean) => {
  try { si ? localStorage.setItem(CLAVE, '1') : localStorage.removeItem(CLAVE); return true; } catch { return false; }
};

/** Registra un evento. No enviar nunca datos personales (nombre, edad, teléfono). */
export const medir = (evento: string, datos: Record<string, string> = {}) => {
  if (!medicionDesactivada()) gtag('event', evento, datos);
};

export const iniciarMedicion = () => {
  // Un solo detector para todos los enlaces de WhatsApp; `data-boton` dice cuál se pulsó.
  document.addEventListener('click', (e) => {
    const enlace = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="https://wa.me/"]');
    if (!enlace) return;
    const { boton = 'otro', curso } = enlace.dataset;
    medir('clic_whatsapp', { boton, ...(curso && { curso }) });
  });

  if (!GA4 || !DOMINIOS.includes(location.hostname) || medicionDesactivada()) return;
  gtag('js', new Date());
  gtag('config', GA4, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4}`;
  document.head.append(s);
};
