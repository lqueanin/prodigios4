// Contenido de la academia. Todo el texto proviene del sitio actual; no se añadieron datos nuevos.
import type { ImageMetadata } from 'astro';
import heroViolin from '../assets/fotos/hero-violin.png';
import comunidad from '../assets/fotos/comunidad.png';
import partituraPiano from '../assets/fotos/partitura-piano.png';
import cursoPiano from '../assets/fotos/curso-piano.png';
import cursoGuitarra from '../assets/fotos/curso-guitarra.png';
import cursoViolin from '../assets/fotos/curso-violin.png';
import cursoCanto from '../assets/fotos/curso-canto.png';
import freddyValle from '../assets/fotos/freddy-valle.webp';
import percyConde from '../assets/fotos/percy-conde.webp';

export const contacto = {
  whatsapp: '51995522159',
  facebook: 'https://www.facebook.com/AcademiadeMusicaProdigios',
  tiktok: 'https://www.tiktok.com/@prodigios.academi',
  direccion: 'Brasil 1318, Tacna',
  maps: 'https://www.google.com/maps/search/?api=1&query=Academia%20de%20M%C3%BAsica%20Prodigios%20Brasil%201318%20Tacna',
  mapaEmbed: 'https://www.google.com/maps?q=Academia%20de%20M%C3%BAsica%20Prodigios%2C%20Brasil%201318%2C%20Tacna%2023001%2C%20Peru&output=embed'
};

export const whatsapp = (mensaje = 'Hola, quisiera información sobre los cursos y horarios de Prodigios.') =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const paginas = [
  { key: 'inicio', label: 'Inicio', href: 'index.html' },
  { key: 'cursos', label: 'Cursos', href: 'cursos.html' },
  { key: 'nosotros', label: 'Nosotros', href: 'nosotros.html' },
  { key: 'profesores', label: 'Profesores', href: 'profesores.html' },
  { key: 'galeria', label: 'Galería', href: 'galeria.html' },
  { key: 'contacto', label: 'Contacto', href: 'contacto.html' }
] as const;

export type Curso = {
  id: string; titulo: string; descripcion: string; publico: string; aprendizaje: string; nivel: string;
  lema: string; lecciones: string[]; foto: ImageMetadata; alt: string; posicion?: string;
};

export const cursos: Curso[] = [
  {
    id: 'piano', titulo: 'Piano', lema: 'Lectura y técnica de piano',
    descripcion: 'Desarrolla tu sensibilidad musical y técnica desde cero o lleva tu talento más lejos.',
    publico: 'Niños, jóvenes y adultos', aprendizaje: 'Técnica, lectura y repertorio', nivel: 'Todos los niveles',
    lecciones: ['Lectura musical y coordinación de ambas manos.', 'Técnica y expresión al tocar.', 'Repertorio para poner en práctica lo aprendido.'],
    foto: cursoPiano, alt: 'Alumnos practicando piano en un aula de la academia', posicion: '30% 60%'
  },
  {
    id: 'guitarra', titulo: 'Guitarra', lema: 'Acordes y acompañamiento',
    descripcion: 'Aprende diferentes estilos y acompaña tus canciones favoritas.',
    publico: 'Niños, jóvenes y adultos', aprendizaje: 'Acordes, ritmo y repertorio', nivel: 'Todos los niveles',
    lecciones: ['Acordes, cambios y acompañamiento.', 'Ritmo y diferentes formas de tocar.', 'Canciones para construir tu repertorio.'],
    foto: cursoGuitarra, alt: 'Alumna practicando acordes con una guitarra acústica', posicion: '45% 40%'
  },
  {
    id: 'violin', titulo: 'Violín', lema: 'Afinación y técnica de arco',
    descripcion: 'Formación clásica y contemporánea para todas las edades.',
    publico: 'Niños, jóvenes y adultos', aprendizaje: 'Postura, afinación y repertorio', nivel: 'Todos los niveles',
    lecciones: ['Postura y manejo del instrumento y el arco.', 'Afinación, lectura y técnica.', 'Repertorio clásico y contemporáneo.'],
    foto: cursoViolin, alt: 'Alumna tocando el violín en una presentación, acompañada por un guitarrista', posicion: '55% 50%'
  },
  {
    id: 'canto', titulo: 'Canto', lema: 'Respiración y técnica vocal',
    descripcion: 'Técnica vocal, interpretación y confianza en tu voz.',
    publico: 'Niños, jóvenes y adultos', aprendizaje: 'Respiración, técnica vocal e interpretación', nivel: 'Todos los niveles',
    lecciones: ['Respiración y técnica vocal.', 'Afinación y expresión al cantar.', 'Interpretación y confianza con tu repertorio.'],
    foto: cursoCanto, alt: 'Alumna cantando frente a un micrófono en el escenario de la academia', posicion: '62% 40%'
  }
];

export type Docente = {
  id: string; nombre: string; area: string; curso?: string; foto?: ImageMetadata; iniciales?: string; bio: string; experiencia?: string[];
};

export const docentes: Docente[] = [
  { id: 'freddy-valle', nombre: 'Freddy Valle Calizaya', area: 'Piano', curso: 'piano', foto: freddyValle, bio: 'Licenciado como Artista Profesional en Música.' },
  {
    id: 'percy-conde', nombre: 'Percy Conde Ramos', area: 'Guitarra', curso: 'guitarra', foto: percyConde,
    bio: 'Licenciado como Artista Profesional en Música y licenciado en Educación Artística, especialidad Música. Enseña técnica de guitarra, lectura musical e interpretación a niños y jóvenes.',
    experiencia: [
      'Desde 2018 · Escuela de Música Prodigios. Talleres de guitarra y ensamble instrumental.',
      '2019 · I.E.E. Francisco Antonio de Zela. Talleres de guitarra y ensamble de guitarras en secundaria.',
      '2018 · I.E. Coronel Bolognesi. Talleres de guitarra y ensamble de instrumentos andinos en secundaria.',
      '2017 · I.E. María Ugarteche de Mac Lean. Talleres de guitarra y ensamble de guitarras en primaria y secundaria.'
    ]
  },
  { id: 'luis-ramos', nombre: 'Luis Rey Joel Ramos Calderon', area: 'Canto', curso: 'canto', iniciales: 'LR', bio: 'Licenciado como Artista Profesional en Música.' },
  {
    id: 'william-torres', nombre: 'William Torres Payehuanca', area: 'Música antigua', iniciales: 'WT',
    bio: 'Artista profesional egresado de la ESFAP Francisco Laso. Fundó el Ensamble de Música Antigua «Passione» y promueve el estudio de la música antigua en Tacna. Ha dirigido eventos de difusión de música clásica y contemporánea en Tacna y Arica.'
  }
];

export const metodo = [
  { titulo: 'Escuchar', texto: 'Conocer tu experiencia, tus gustos y lo que quieres aprender.' },
  { titulo: 'Practicar', texto: 'Conectar la técnica con las canciones y el repertorio que vas descubriendo.' },
  { titulo: 'Compartir', texto: 'Aprender a interpretar, ganar confianza y disfrutar haciendo música.' }
];

export type Foto = { id: string; titulo: string; categoria: 'clases' | 'instrumentos' | 'voz'; foto: ImageMetadata; alt: string; posicion?: string };

export const categorias = { todos: 'Todas', clases: 'En clase', instrumentos: 'Instrumentos', voz: 'Voz' } as const;

export const galeria: Foto[] = [
  { id: 'violin-practica', titulo: 'Una melodía al violín', categoria: 'clases', foto: heroViolin, alt: 'Alumnos de violín tocando juntos en el aula', posicion: '74% 50%' },
  { id: 'en-compania', titulo: 'Aprender en compañía', categoria: 'clases', foto: comunidad, alt: 'Ensamble de guitarras de la academia durante una presentación', posicion: '70% 50%' },
  { id: 'guitarra-detalle', titulo: 'El ritmo de las cuerdas', categoria: 'instrumentos', foto: cursoGuitarra, alt: 'Alumna practicando acordes de guitarra', posicion: '45% 40%' },
  { id: 'voz-expresion', titulo: 'Encontrar tu voz', categoria: 'voz', foto: cursoCanto, alt: 'Alumna cantando frente a un micrófono', posicion: '62% 40%' },
  { id: 'piano-detalle', titulo: 'Entre teclas y notas', categoria: 'instrumentos', foto: cursoPiano, alt: 'Alumnos practicando piano en el aula', posicion: '30% 60%' },
  { id: 'violin-interpretacion', titulo: 'La expresión de un arco', categoria: 'instrumentos', foto: cursoViolin, alt: 'Alumna interpretando una pieza de violín', posicion: '55% 50%' },
  { id: 'partituras', titulo: 'Tiempo de estudio', categoria: 'instrumentos', foto: partituraPiano, alt: 'Partitura abierta sobre un teclado', posicion: '72% 50%' }
];

export const preguntas = [
  ['¿Hay clases para niños, jóvenes y adultos?', 'Sí. Prodigios ofrece opciones para distintas edades. Al escribirnos, indícanos la edad del alumno para orientarte mejor.'],
  ['¿Necesito experiencia previa?', 'No es necesario empezar con experiencia. Puedes contarnos si estás comenzando desde cero o si ya has estudiado música antes.'],
  ['¿Y si todavía no sé qué curso elegir?', 'Puedes escribirnos aunque aún no lo tengas decidido. Cuéntanos qué te interesa o qué buscas aprender y podremos orientarte entre las opciones disponibles.']
];

export const fotos = { heroViolin, comunidad, partituraPiano };
