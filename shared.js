// Copied from lqueanin/prodigios4, branch mejora-home-uiux: site.js.
const prodigiosContact = Object.freeze({
  whatsapp: '51995522159',
  facebook: 'https://www.facebook.com/AcademiadeMusicaProdigios',
  tiktok: 'https://www.tiktok.com/@prodigios.academi'
});
const prodigiosWhatsAppURL = (message = 'Hola, quisiera información sobre los cursos y horarios de Prodigios.') =>
  `https://wa.me/${prodigiosContact.whatsapp}?text=${encodeURIComponent(message)}`;

const contactIcon = (name, size = 22) => {
  const paths = {
    note: '<path d="M9 17V4l11-2v13M9 8l11-2"/><ellipse cx="5.5" cy="18" rx="3.5" ry="2"/><ellipse cx="16.5" cy="16" rx="3.5" ry="2"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    person: '<circle cx="12" cy="7" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    arrow: '<path d="M5 12h14M14 7l5 5-5 5"/>'
  };
  if (name === 'whatsapp') return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.arrow}</svg>`;
};
const contactBrand = () => `<a class="home-brand" href="index.html" aria-label="Academia de Música Prodigios, ir al inicio">${contactIcon('note', 35)}<span>PRODIGIOS</span><small>tu academia, tu música</small></a>`;

window.prodigiosHeader = () => `<header class="home-header"><div class="home-container home-header-inner">${contactBrand()}${nav('home-desktop-nav')}<a class="home-whatsapp-pill" href="contacto.html#whatsapp">${contactIcon('whatsapp', 19)}<span>WhatsApp</span></a><details class="home-mobile-menu"><summary aria-label="Abrir menú"><span></span><span></span><span></span></summary>${nav('home-mobile-nav')}</details></div></header>`;

window.prodigiosFooter = () => {
  const contactLink = hash => document.body.dataset.page === 'contacto' ? hash : `contacto.html${hash}`;
  return `<footer class="home-footer" aria-label="Pie de página"><div class="home-container home-footer-top"><div class="home-footer-intro">${contactBrand()}<p>Clases presenciales de piano, guitarra, violín y canto para niños, jóvenes y adultos en Tacna.</p><a class="home-button home-button-gold" href="${contactLink('#whatsapp')}">${contactIcon('whatsapp', 18)}<span>Consultar horarios</span><span class="home-button-arrow" aria-hidden="true">→</span></a></div><div class="home-footer-grid"><div class="home-footer-column"><h2>Navegación</h2><nav aria-label="Navegación secundaria">${pages.map(item => `<a href="${item.href}">${item.label}</a>`).join('')}</nav></div><div class="home-footer-column"><h2>Cursos</h2><nav aria-label="Cursos de Prodigios"><a href="cursos.html#piano">Piano</a><a href="cursos.html#guitarra">Guitarra</a><a href="cursos.html#violin">Violín</a><a href="cursos.html#canto">Canto</a></nav></div><div class="home-footer-column home-footer-contact"><h2>Contacto</h2><span>${contactIcon('pin', 17)} Tacna, Perú</span><a href="${contactLink('#whatsapp')}">${contactIcon('whatsapp', 17)} Escribir por WhatsApp</a><a href="${contactLink('#formulario')}">Formulario de contacto <span aria-hidden="true">↗</span></a></div></div></div><div class="home-container home-footer-bottom"><span>© Academia de Música Prodigios</span><span><a href="${prodigiosContact.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a> · <a href="${prodigiosContact.tiktok}" target="_blank" rel="noopener noreferrer">TikTok</a></span><a href="#top">Volver arriba ↑</a></div></footer>`;
};


// Published faculty profiles, shared by the home page and the faculty directory.
const academyFaculty = [
  {
    id: 'freddy-valle', name: 'Freddy Valle Calizaya', area: 'Piano', course: 'piano',
    photo: 'assets/docentes/freddy-valle.webp',
    bio: 'Licenciado como Artista Profesional en Música.'
  },
  {
    id: 'percy-conde', name: 'Percy Conde Ramos', area: 'Guitarra', course: 'guitarra',
    photo: 'assets/docentes/percy-conde.webp',
    bio: 'Licenciado como Artista Profesional en Música y licenciado en Educación Artística, especialidad Música. Enseña técnica de guitarra, lectura musical e interpretación a niños y jóvenes.',
    experience: [
      'Desde 2018 · Escuela de Música Prodigios. Talleres de guitarra y ensamble instrumental.',
      '2019 · I.E.E. Francisco Antonio de Zela. Talleres de guitarra y ensamble de guitarras en secundaria.',
      '2018 · I.E. Coronel Bolognesi. Talleres de guitarra y ensamble de instrumentos andinos en secundaria.',
      '2017 · I.E. María Ugarteche de Mac Lean. Talleres de guitarra y ensamble de guitarras en primaria y secundaria.'
    ]
  },
  {
    id: 'luis-ramos', name: 'Luis Rey Joel Ramos Calderon', area: 'Canto', course: 'canto',
    initials: 'LR', bio: 'Licenciado como Artista Profesional en Música.'
  },
  {
    id: 'william-torres', name: 'William Torres Payehuanca', area: 'Música antigua',
    initials: 'WT',
    bio: 'Artista profesional egresado de la ESFAP Francisco Laso. Fundó el Ensamble de Música Antigua «Passione» y promueve el estudio de la música antigua en Tacna. Ha dirigido eventos de difusión de música clásica y contemporánea en Tacna y Arica.'
  }
];

const facultyPortrait = person => person.photo
  ? `<img class="faculty-portrait" src="${person.photo}" alt="Retrato de ${person.name}" loading="lazy" decoding="async">`
  : `<span class="faculty-monogram" aria-hidden="true">${person.initials}</span>`;
