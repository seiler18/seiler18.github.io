import { t } from './idioma.js'

/* ============================================================
   JESÚS SEILER, PARA UN BUSCADOR (núcleo común: ver tokens.css)

   Los tres sitios declaran a la misma persona, y el `@id` las une: por eso los
   datos son uno solo. `persona()` va una vez por sitio, en su portada; las
   demás páginas la nombran con `autoria`.

   Sin empleador: el sitio de servicios ISO no puede nombrarlo.
   ============================================================ */

const ID = 'https://seiler18.github.io/#jesus-seiler'
const NOMBRE = 'Jesús Seiler'
const URL_PROPIA = 'https://seiler18.github.io/'

export const persona = () => ({
  '@type': 'Person',
  '@id': ID,
  name: NOMBRE,
  url: URL_PROPIA,
  image: `${URL_PROPIA}assets/img/jesus-seiler.webp`,
  jobTitle: t({ es: 'Auditor interno ISO y analista de sistemas', en: 'ISO internal auditor and systems analyst' }),
  description: t({
    es: 'Auditor interno en seis normas ISO, analista de sistemas y desarrollador en Puerto Montt, Chile.',
    en: 'Internal auditor for six ISO standards, systems analyst and developer in Puerto Montt, Chile.',
  }),
  address: { '@type': 'PostalAddress', addressLocality: 'Puerto Montt', addressRegion: 'Los Lagos', addressCountry: 'CL' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Universidad del Zulia' },
    { '@type': 'CollegeOrUniversity', name: 'Instituto Profesional AIEP' },
  ],
  knowsLanguage: ['es', 'en'],
  knowsAbout: ['ISO 9001', 'ISO 14001', 'ISO 45001', 'ISO/IEC 27001', 'ISO 22301', 'ISO/IEC 20000-1', 'Apache OFBiz', 'Python', 'SQL', 'JavaScript', 'Java', 'Kotlin'],
  sameAs: ['https://www.linkedin.com/in/ichbinseiler/', 'https://github.com/seiler18', 'https://gitlab.com/seiler18'],
})

/** Quién lo hizo, para una página o un proyecto. */
export const autoria = { '@type': 'Person', '@id': ID, name: NOMBRE, url: URL_PROPIA }
