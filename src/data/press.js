// Kinds of press mention: label, stripe color and icon.
export const PRESS_KINDS = {
  press: { label: { es: 'Prensa', en: 'Press' }, gradient: 'from-blue-500 to-cyan-500', icon: 'newspaper' },
  feature: { label: { es: 'Aparición', en: 'Feature' }, gradient: 'from-purple-500 to-pink-500', icon: 'pin' },
  document: { label: { es: 'Documento', en: 'Document' }, gradient: 'from-amber-500 to-orange-500', icon: 'document' },
}

// `date` is left out when the source does not give one. `clip` is the picture of the card.
export const pressItems = [
  {
    kind: 'press',
    date: '2025-10-08',
    source: 'Semanario AED',
    url: 'https://www.facebook.com/share/18kPC14NN5/',
    title: {
      es: 'Alta convocatoria en limpieza del Estero Puangue',
      en: 'High Turnout at Estero Puangue Cleanup',
    },
    summary: {
      es: 'Cerca de 50 voluntarios, incluyendo estudiantes del curso SUS1000 (Sustentabilidad) de la Pontificia Universidad Católica de Chile, participaron en la segunda jornada de limpieza del Estero Puangue en Curacaví.',
      en: 'About 50 volunteers, including students from the Pontificia Universidad Católica de Chile SUS1000 (Sustainability) course, took part in the second cleanup of the Estero Puangue stream in Curacaví.',
    },
    clip: '/press/clippings/estero_puangue.jpg',
  },
  {
    kind: 'feature',
    source: 'Open Source UC',
    url: 'https://osuc.dev/about/#semester-2024-1',
    title: {
      es: 'Open Source UC — Miembro del equipo y comunidad',
      en: 'Open Source UC — Team member and contributor',
    },
    summary: {
      es: 'Miembro activo de la comunidad Open Source UC, contribuyendo a su crecimiento.',
      en: 'Active member of the Open Source UC community, contributing to its growth.',
    },
    clip: '/press/clippings/osuc.png',
  },
  {
    kind: 'feature',
    source: 'Instagram',
    url: 'https://www.instagram.com/reel/CzB-wLVuWg8/',
    title: {
      es: 'Entrevista sobre Open Source UC en Instagram',
      en: 'Interview about Open Source UC on Instagram',
    },
    summary: {
      es: 'Entrevista sobre la comunidad Open Source UC, proyectos de código abierto y el ecosistema tecnológico universitario.',
      en: 'Interview about Open Source UC, open source projects, and the university tech ecosystem.',
    },
    clip: '/press/clippings/instagram_reel.jpg',
  },
  {
    kind: 'press',
    source: 'Ingeniería UC',
    url: 'https://www.ing.uc.cl/noticias/novatos-y-novatas-reciben-reconocimiento-en-ceremonia-de-matricula-de-honor/',
    title: {
      es: 'Novatos reciben reconocimiento en Matrícula de Honor',
      en: 'Freshmen Receive Recognition at the Honors Enrollment Ceremony',
    },
    summary: {
      es: 'Nota de Ingeniería UC sobre la ceremonia de Matrícula de Honor.',
      en: 'Engineering UC article about the Honors Enrollment Ceremony.',
    },
    clip: '/press/clippings/ingenieria_uc.jpg',
  },
  {
    kind: 'press',
    date: '2020-03-30',
    source: 'Matemáticas UC',
    url: 'https://www.mat.uc.cl/noticias/2020-03-30/taller-de-investigacion-matematica-inicio-sus-clases-en-linea.html',
    title: {
      es: 'Taller de investigación matemática inició sus clases en línea',
      en: 'Mathematical Research Workshop Started Its Classes Online',
    },
    summary: {
      es: 'Nota de Matemáticas UC sobre el inicio en modalidad online del taller de investigación matemática.',
      en: 'Mathematics UC article about the start of the mathematical research workshop in online format.',
    },
    clip: '/press/clippings/matematicas_uc.jpg',
  },
  {
    kind: 'document',
    date: '2018',
    source: 'Olimpiada de Matemática de Chile',
    url: '/news/FinalONM2018.pdf',
    title: {
      es: 'Final Olimpiada Nacional de Matemática 2018',
      en: 'National Math Olympiad 2018 Final',
    },
    summary: {
      es: 'Documento oficial de la Olimpiada Nacional de Matemática 2018.',
      en: 'Official PDF document for the 2018 National Math Olympiad final.',
    },
    clip: '/press/clippings/olimpiada.jpg',
  },
]
