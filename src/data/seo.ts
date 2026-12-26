// Datos estructurados (JSON-LD) para buscadores. Se arman con el contenido de academia.ts:
// si cambia un precio, un curso o una pregunta, se actualizan solos.
import { contacto, cursos, director, docentes, paginas, precios, type Pregunta } from './academia';

export const SITIO = 'https://academiaprodigios.pe';
export const NOMBRE = 'Academia de Música Prodigios';
export const url = (ruta: string) => new URL(ruta, SITIO).href;
const ID = `${SITIO}/#academia`;

const direccion = {
  '@type': 'PostalAddress', streetAddress: 'Brasil 1318', addressLocality: 'Tacna', addressRegion: 'Tacna', postalCode: '23001', addressCountry: 'PE'
};
const oferta = (extra = {}) => ({ '@type': 'Offer', category: 'Paid', price: precios.mensualidad, priceCurrency: 'PEN', ...extra });

export const academia = {
  '@type': ['EducationalOrganization', 'LocalBusiness'], '@id': ID, name: NOMBRE, alternateName: 'Prodigios', url: url('/'),
  description: 'Academia de música en Tacna con clases presenciales de piano, guitarra, violín, viola, violoncelo, requinto, ukelele y canto para niños desde los 7 años, jóvenes y adultos.',
  slogan: 'Tu academia, tu música', logo: url('/logo.png'), image: url('/vista-previa.jpg'),
  telephone: `+${contacto.whatsapp}`, address: direccion, hasMap: contacto.maps, areaServed: { '@type': 'City', name: 'Tacna' },
  priceRange: `S/ ${precios.matricula} – S/ ${precios.descuentos[0].total}`, currenciesAccepted: 'PEN',
  founder: { '@type': 'Person', name: director.nombre, jobTitle: director.cargo },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '20:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '17:00' }
  ],
  contactPoint: { '@type': 'ContactPoint', telephone: `+${contacto.whatsapp}`, contactType: 'customer service', availableLanguage: 'es' },
  sameAs: [contacto.facebook, contacto.tiktok]
};

export const sitioWeb = { '@type': 'WebSite', '@id': `${SITIO}/#sitio`, url: url('/'), name: NOMBRE, inLanguage: 'es-PE', publisher: { '@id': ID } };

export const migas = (clave: string) => {
  const p = paginas.find((x) => x.key === clave);
  return p && clave !== 'inicio' ? [{
    '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: url('/') },
      { '@type': 'ListItem', position: 2, name: p.label, item: url(p.href) }
    ]
  }] : [];
};

export const listaCursos = {
  '@type': 'ItemList', name: 'Cursos de música en Tacna', itemListElement: cursos.map((c, i) => {
    const docente = docentes.find((d) => d.cursos.includes(c.id));
    const enlace = url(`/cursos#${c.id}`);
    return {
      '@type': 'ListItem', position: i + 1, item: {
        '@type': 'Course', '@id': enlace, url: enlace, name: `Curso de ${c.titulo.toLowerCase()} en Tacna`, description: c.descripcion, inLanguage: 'es',
        teaches: c.lecciones, provider: { '@id': ID }, offers: oferta({ url: url('/cursos#precios') }),
        hasCourseInstance: {
          '@type': 'CourseInstance', courseMode: 'Onsite', location: { '@type': 'Place', name: NOMBRE, address: direccion },
          ...(docente && { instructor: { '@type': 'Person', name: docente.nombre } })
        }
      }
    };
  })
};

export const equipo = docentes.map((d) => ({
  '@type': 'Person', '@id': url(`/profesores#${d.id}`), name: d.nombre, jobTitle: `Docente de ${d.area.toLowerCase()}`, description: d.bio, worksFor: { '@id': ID }
}));

export const faq = (preguntas: Pregunta[]) => ({
  '@type': 'FAQPage', mainEntity: preguntas.map((p) => ({ '@type': 'Question', name: p.pregunta, acceptedAnswer: { '@type': 'Answer', text: p.respuesta } }))
});
