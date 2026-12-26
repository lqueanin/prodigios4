// Contenido de la academia.
// Los datos marcados con `prueba: true` están por confirmar: solo se ven con `npm run dev`
// y nunca se publican. Al confirmar un dato, corrige el texto y quita la marca.
import type { ImageMetadata } from 'astro';
import heroViolin from '../assets/fotos/hero-violin.png';
import comunidad from '../assets/fotos/comunidad.png';
import partituraPiano from '../assets/fotos/partitura-piano.png';
import cursoPiano from '../assets/fotos/curso-piano.webp';
import cursoGuitarra from '../assets/fotos/curso-guitarra.webp';
import cursoViolin from '../assets/fotos/curso-violin.webp';
import cursoCanto from '../assets/fotos/curso-canto.webp';
import cursoGuitarraElectrica from '../assets/fotos/curso-guitarra-electrica.jpg';
import cursoRequinto from '../assets/fotos/curso-requinto.jpg';
import cursoUkelele from '../assets/fotos/curso-ukelele.jpg';
import cursoViola from '../assets/fotos/curso-viola.jpg';
import cursoVioloncelo from '../assets/fotos/curso-violoncelo.jpg';
import freddyValle from '../assets/fotos/freddy-valle.webp';
import anthonyAraoz from '../assets/fotos/anthony-araoz.webp';
import luisRamos from '../assets/fotos/luis-ramos.webp';
import williamTorres from '../assets/fotos/william-torres.webp';
import percyConde from '../assets/fotos/percy-conde.webp';

type Prueba = { prueba?: boolean };
const publicables = <T extends Prueba>(lista: T[]) => lista.filter((x) => import.meta.env.DEV || !x.prueba);

export const contacto = {
  whatsapp: '51995522159',
  facebook: 'https://www.facebook.com/AcademiadeMusicaProdigios',
  tiktok: 'https://www.tiktok.com/@prodigios.academi',
  direccion: 'Brasil 1318, Tacna',
  maps: 'https://www.google.com/maps/search/?api=1&query=Academia%20de%20M%C3%BAsica%20Prodigios%20Brasil%201318%20Tacna',
  resenas: 'https://maps.app.goo.gl/T3fkMoWNH9oZvMBP8',
  mapaEmbed: 'https://www.google.com/maps?q=Academia%20de%20M%C3%BAsica%20Prodigios%2C%20Brasil%201318%2C%20Tacna%2023001%2C%20Peru&output=embed'
};

export const whatsapp = (mensaje = 'Hola, quisiera información sobre los cursos y los cupos disponibles en Prodigios.') =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const paginas = [
  { key: 'inicio', label: 'Inicio', href: '/' },
  { key: 'cursos', label: 'Cursos', href: '/cursos' },
  { key: 'nosotros', label: 'Nosotros', href: '/nosotros' },
  { key: 'profesores', label: 'Profesores', href: '/profesores' },
  { key: 'galeria', label: 'Galería', href: '/galeria' },
  { key: 'contacto', label: 'Contacto', href: '/contacto' }
] as const;

export type Dato = Prueba & { icono: 'personas' | 'nota' | 'reloj' | 'corazon'; texto: string };

// Según la academia (24/12/2026): en qué cursos hay instrumento para practicar en clase.
export const etiquetaInstrumento = {
  aula: 'Instrumento disponible en clase',
  propio: 'Debes traer tu instrumento',
  voz: 'No necesitas instrumento'
} as const;

export type Curso = {
  id: string; instrumento: keyof typeof etiquetaInstrumento; titulo: string; descripcion: string; aprendizaje: string;
  lema: string; lecciones: string[]; foto: ImageMetadata; alt: string; posicion?: string; horario: Turno[];
};

// Horarios de clase, tomados de los afiches de la academia (diciembre de 2026).
export type Turno = { dias: string; manana?: string[]; tarde?: string[] };

const horarioPianoCanto: Turno[] = [
  { dias: 'Lunes, miércoles y viernes', manana: ['9:00 – 10:00', '10:00 – 11:00', '11:00 – 12:00'], tarde: ['3:00 – 4:00', '4:00 – 5:00', '5:00 – 6:00', '6:00 – 7:00', '7:00 – 8:00'] },
  { dias: 'Martes y jueves', manana: ['9:00 – 10:30', '10:30 – 12:00'], tarde: ['3:30 – 5:00', '5:00 – 6:30', '6:30 – 8:00'] },
  { dias: 'Sábado', manana: ['10:00 – 12:00'] }
];
const horarioGuitarra: Turno[] = [
  { dias: 'Lunes, miércoles y viernes', manana: ['9:00 – 10:00', '10:00 – 11:00', '11:00 – 12:00'], tarde: ['2:00 – 3:00', '3:00 – 4:00', '4:00 – 5:00', '5:00 – 6:00', '6:00 – 7:00', '7:00 – 8:00'] },
  { dias: 'Martes y jueves', manana: ['9:00 – 10:30'], tarde: ['3:30 – 5:00', '5:00 – 6:30', '6:30 – 8:00'] }
];
// Guitarra eléctrica, requinto y ukelele
const horarioCuerdas: Turno[] = [
  { dias: 'Lunes, miércoles y viernes', manana: ['9:00 – 10:00', '10:00 – 11:00', '11:00 – 12:00'], tarde: ['4:00 – 5:00', '5:00 – 6:00', '6:00 – 7:00'] },
  { dias: 'Martes y jueves', tarde: ['3:30 – 5:00', '5:00 – 6:30'] }
];
// Violín, viola y violoncelo
const horarioArcos: Turno[] = [
  { dias: 'Lunes, miércoles y viernes', tarde: ['7:00 – 8:00'] },
  { dias: 'Martes y jueves', manana: ['10:30 – 12:00'], tarde: ['6:30 – 8:00'] },
  { dias: 'Sábado', manana: ['10:00 – 12:00'] }
];

// Las fotos de guitarra eléctrica, requinto, ukelele, viola y violoncelo están generadas con IA:
// no muestran a alumnos reales. Conviene reemplazarlas cuando haya fotos de la academia.
export const cursos: Curso[] = [
  {
    id: 'piano', instrumento: 'aula', titulo: 'Piano', lema: 'Lectura y técnica de piano',
    descripcion: 'Desarrolla tu sensibilidad musical y técnica desde cero o lleva tu talento más lejos.',
    aprendizaje: 'Técnica, lectura y repertorio',
    lecciones: ['Lectura musical y coordinación de ambas manos.', 'Técnica y expresión al tocar.', 'Repertorio para poner en práctica lo aprendido.'],
    foto: cursoPiano, alt: 'Alumnos practicando piano en un aula de la academia', posicion: '30% 60%',
    horario: horarioPianoCanto
  },
  {
    id: 'guitarra', instrumento: 'aula', titulo: 'Guitarra', lema: 'Acordes y acompañamiento',
    descripcion: 'Aprende diferentes estilos y acompaña tus canciones favoritas.',
    aprendizaje: 'Acordes, ritmo y repertorio',
    lecciones: ['Acordes, cambios y acompañamiento.', 'Ritmo y diferentes formas de tocar.', 'Canciones para construir tu repertorio.'],
    foto: cursoGuitarra, alt: 'Alumna practicando acordes con una guitarra acústica', posicion: '45% 40%',
    horario: horarioGuitarra
  },
  {
    id: 'guitarra-electrica', instrumento: 'propio', titulo: 'Guitarra eléctrica', lema: 'Riffs, ritmo y solos',
    descripcion: 'Descubre el sonido de la guitarra eléctrica y toca la música que te gusta.',
    aprendizaje: 'Técnica, riffs y acompañamiento',
    lecciones: ['Postura, púa y digitación.', 'Acordes, riffs y ritmo.', 'Canciones y primeros solos.'],
    foto: cursoGuitarraElectrica, alt: 'Joven tocando una guitarra eléctrica junto a un amplificador', posicion: '55% 50%',
    horario: horarioCuerdas
  },
  {
    id: 'requinto', instrumento: 'aula', titulo: 'Requinto', lema: 'Melodías y adornos',
    descripcion: 'Aprende a llevar la melodía con el requinto, la voz cantante de boleros y valses.',
    aprendizaje: 'Punteo, melodía y repertorio',
    lecciones: ['Punteo y digitación.', 'Introducciones, melodías y adornos.', 'Repertorio para tocar solo o acompañado.'],
    foto: cursoRequinto, alt: 'Joven punteando un requinto frente a un atril', posicion: '40% 50%',
    horario: horarioCuerdas
  },
  {
    id: 'ukelele', instrumento: 'aula', titulo: 'Ukelele', lema: 'Primeros acordes y ritmo',
    descripcion: 'Un instrumento pequeño y alegre para empezar a tocar y acompañar canciones.',
    aprendizaje: 'Acordes, rasgueo y canciones',
    lecciones: ['Postura, afinación y primeros acordes.', 'Rasgueos y cambios de acorde.', 'Canciones para tocar y cantar.'],
    foto: cursoUkelele, alt: 'Niña sonriendo mientras toca el ukelele', posicion: '72% 50%',
    horario: horarioCuerdas
  },
  {
    id: 'violin', instrumento: 'aula', titulo: 'Violín', lema: 'Afinación y técnica de arco',
    descripcion: 'Formación clásica y contemporánea para niños, jóvenes y adultos.',
    aprendizaje: 'Postura, afinación y repertorio',
    lecciones: ['Postura y manejo del instrumento y el arco.', 'Afinación, lectura y técnica.', 'Repertorio clásico y contemporáneo.'],
    foto: cursoViolin, alt: 'Alumna tocando el violín en una presentación, acompañada por un guitarrista', posicion: '55% 50%',
    horario: horarioArcos
  },
  {
    id: 'viola', instrumento: 'propio', titulo: 'Viola', lema: 'Sonido cálido y técnica de arco',
    descripcion: 'Explora el timbre cálido y profundo de la viola, desde las bases del instrumento.',
    aprendizaje: 'Postura, afinación y repertorio',
    lecciones: ['Postura y manejo del instrumento y el arco.', 'Afinación, lectura y técnica.', 'Repertorio para interpretar solo y en conjunto.'],
    foto: cursoViola, alt: 'Joven tocando la viola frente a un atril', posicion: '62% 50%',
    horario: horarioArcos
  },
  {
    id: 'violoncelo', instrumento: 'propio', titulo: 'Violoncelo', lema: 'Arco, afinación y expresión',
    descripcion: 'Desarrolla un sonido profundo y expresivo con el violoncelo.',
    aprendizaje: 'Postura, arco y repertorio',
    lecciones: ['Postura y manejo del instrumento y el arco.', 'Afinación, lectura y técnica.', 'Repertorio para interpretar solo y en conjunto.'],
    foto: cursoVioloncelo, alt: 'Joven tocando el violoncelo en un aula', posicion: '56% 50%',
    horario: horarioArcos
  },
  {
    id: 'canto', instrumento: 'voz', titulo: 'Canto', lema: 'Respiración y técnica vocal',
    descripcion: 'Técnica vocal, interpretación y confianza en tu voz.',
    aprendizaje: 'Respiración, técnica vocal e interpretación',
    lecciones: ['Respiración y técnica vocal.', 'Afinación y expresión al cantar.', 'Interpretación y confianza con tu repertorio.'],
    foto: cursoCanto, alt: 'Alumna cantando frente a un micrófono en el escenario de la academia', posicion: '62% 40%',
    horario: horarioPianoCanto
  }
];

// Lo que es igual en todos los cursos se muestra una sola vez, debajo del selector.
export const datosComunes: Dato[] = publicables([
  { icono: 'personas', texto: 'Grupos de hasta 6 alumnos' },
  { icono: 'corazon', texto: 'Niños desde los 7 años, jóvenes y adultos' }
]);

// Datos enviados por la academia (26/12/2026). El letrero del fondo de la foto es intencional: no recortarlo.
export const director = {
  nombre: 'Anthony Araoz', cargo: 'Director', foto: anthonyAraoz, alt: 'Anthony Araoz, director de la Academia de Música Prodigios',
  bio: 'Cantante y compositor de Tacna, con más de 20 años de trayectoria artística en diferentes orquestas.',
  trayectoria: [
    { titulo: 'Bachiller como Artista Profesional', detalle: 'Medalla de oro a la mejor propuesta artística de la ESFAP.' },
    { titulo: 'Academia de Música Prodigios', detalle: 'Director en la actualidad.' },
    { titulo: 'La Orquesta de Oro', detalle: 'Representante de la orquesta.' }
  ]
};

export type Docente = {
  id: string; nombre: string; area: string; cursos: string[]; foto?: ImageMetadata; iniciales?: string; bio: string; experiencia?: string[];
};

export const docentes: Docente[] = [
  { id: 'freddy-valle', nombre: 'Freddy Valle Calizaya', area: 'Piano', cursos: ['piano'], foto: freddyValle, bio: 'Licenciado como Artista Profesional en Música.' },
  {
    id: 'percy-conde', nombre: 'Percy Conde Ramos', area: 'Guitarra, guitarra eléctrica, requinto y ukelele', cursos: ['guitarra', 'guitarra-electrica', 'requinto', 'ukelele'], foto: percyConde,
    bio: 'Licenciado como Artista Profesional en Música y licenciado en Educación Artística, especialidad Música. Enseña técnica de guitarra, lectura musical e interpretación a niños, jóvenes y adultos.',
    experiencia: [
      'Desde 2019 · Academia de Música Prodigios. Talleres de guitarra y ensamble instrumental.',
      '2019 · I.E.E. Francisco Antonio de Zela. Talleres de guitarra y ensamble de guitarras en secundaria.',
      '2018 · I.E. Coronel Bolognesi. Talleres de guitarra y ensamble de instrumentos andinos en secundaria.',
      '2017 · I.E. María Ugarteche de Mac Lean. Talleres de guitarra y ensamble de guitarras en primaria y secundaria.'
    ]
  },
  { id: 'luis-ramos', nombre: 'Luis Rey Joel Ramos Calderon', area: 'Canto', cursos: ['canto'], foto: luisRamos, bio: 'Licenciado como Artista Profesional en Música.' },
  {
    id: 'william-torres', nombre: 'William Torres Payehuanca', area: 'Violín, viola y violoncelo', cursos: ['violin', 'viola', 'violoncelo'], foto: williamTorres,
    bio: 'Artista profesional egresado de la ESFAP Francisco Laso. En Prodigios enseña violín, viola y violoncelo, y acerca a sus alumnos al repertorio de cuerdas. Fundó el Ensamble de Música Antigua «Passione» y promueve el estudio de la música antigua en Tacna. Ha dirigido eventos de difusión de música clásica y contemporánea en Tacna y Arica.'
  }
];

export const metodo = [
  { titulo: 'Escuchar', texto: 'Conocer tu experiencia, tus gustos y lo que quieres aprender.' },
  { titulo: 'Practicar', texto: 'Conectar la técnica con las canciones y el repertorio que vas descubriendo.' },
  { titulo: 'Compartir', texto: 'Tocar para otros y ganar confianza: los alumnos se presentan más de dos veces al año.' }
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

// Precios en soles, tomados del afiche de la academia (diciembre de 2026).
// Cada descuento lleva el total a pagar; el ahorro se calcula frente a dos mensualidades.
export const soles = (monto: number) => `S/\u00a0${monto}`;
export const precios = {
  matricula: 20,
  mensualidad: 180,
  descuentos: [
    { icono: 'nota', titulo: 'Dos cursos', detalle: 'Un alumno que lleva dos cursos', total: 340 },
    { icono: 'personas', titulo: 'Dos alumnos', detalle: 'Dos personas que se inscriben juntas', total: 340 },
    { icono: 'reloj', titulo: 'Dos meses', detalle: 'Dos meses pagados juntos', total: 320 }
  ]
} as const;

export type Pregunta = Prueba & { pregunta: string; respuesta: string };

export const preguntas: Pregunta[] = [
  { pregunta: '¿Hay clases para niños, jóvenes y adultos?', respuesta: 'Sí. Recibimos alumnos desde los 7 años y hay clases para adultos en todos los cursos.' },
  { pregunta: '¿Necesito experiencia previa?', respuesta: 'No es necesario empezar con experiencia. Puedes contarnos si estás comenzando desde cero o si ya has estudiado música antes.' },
  { pregunta: '¿Y si todavía no sé qué curso elegir?', respuesta: 'Puedes escribirnos aunque aún no lo tengas decidido. Cuéntanos qué te interesa o qué buscas aprender y podremos orientarte entre las opciones disponibles.' }
];

export const preguntasInicio: Pregunta[] = publicables([
  { pregunta: '¿Necesito tener mi propio instrumento?', respuesta: 'Depende del curso. Para piano, guitarra, requinto, ukelele y violín hay instrumentos en la academia. Para guitarra eléctrica, viola y violoncelo debes traer el tuyo. Para canto no necesitas ninguno.' },
  { pregunta: '¿Cuánto cuestan las clases?', respuesta: `La mensualidad es de ${soles(precios.mensualidad)} y la matrícula, de ${soles(precios.matricula)}. Hay descuentos por llevar dos cursos, por inscribir a dos alumnos y por pagar dos meses juntos.` },
  { pregunta: '¿Las clases son individuales o grupales?', respuesta: 'Son grupales y presenciales, con un máximo de 6 alumnos por horario. El profesor parte de tu nivel, corrige tu técnica durante la clase y te propone ejercicios y repertorio según tu avance.' },
  { pregunta: '¿Desde qué edad se puede empezar?', respuesta: 'Desde los 7 años. También hay clases para jóvenes y adultos en todos los cursos.' },
  { pregunta: '¿Hay una clase de prueba?', respuesta: 'Sí, y es gratis. Escríbenos por WhatsApp y te sugerimos un horario para que vengas.' },
  { pregunta: '¿Se pueden recuperar las clases perdidas?', respuesta: 'Sí, una clase al mes, si avisas por lo menos dos días antes.' },
  { pregunta: '¿Cómo elijo mi horario?', respuesta: 'Eliges un bloque fijo de los publicados en cada curso; por ejemplo, lunes, miércoles y viernes de 4:00 a 5:00. Puedes empezar cualquier día.' }
]);

// Confirmado por la academia (24/12/2026).
export const horarios = publicables<Prueba & { dias: string; horas: string }>([
  { dias: 'Lunes a viernes', horas: '9:00 a. m. – 8:00 p. m.' },
  { dias: 'Sábado', horas: '9:00 a. m. – 5:00 p. m.' },
  { dias: 'Domingo', horas: 'Cerrado' }
]);

// Publicar solo testimonios reales y con permiso de quien los da.
export type Testimonio = Prueba & { tipo: 'familia' | 'adulto'; texto: string; nombre: string; detalle: string };
export const testimonios: Testimonio[] = publicables([
  { tipo: 'familia', texto: '[Testimonio de una madre o un padre: qué cambió en su hijo o hija desde que empezó.]', nombre: '[Nombre]', detalle: '[Curso y edad del alumno]', prueba: true },
  { tipo: 'adulto', texto: '[Testimonio de un alumno adulto: por qué empezó y cómo se siente en clase.]', nombre: '[Nombre]', detalle: '[Curso]', prueba: true },
  { tipo: 'familia', texto: '[Testimonio de una familia: trato de los profesores, ambiente o presentaciones.]', nombre: '[Nombre]', detalle: '[Curso y edad del alumno]', prueba: true }
]);

export const fotos = { heroViolin, comunidad, partituraPiano };
