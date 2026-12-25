import { hoyEnChile } from './hoy.js'
import { boton, esExterno, icono, titular } from './html.js'
import { idiomaActual, t } from './idioma.js'
import { isotipo } from './isotipo.js'

/* ============================================================
   ARMAZÓN — cabecera, pie y marco de cada página
   (núcleo común: ver tokens.css)
   ============================================================ */

/** Los tres sitios. El pie de cada uno enlaza a los otros dos. */
export const LAMINAS = [
  { id: 'hub', nombre: { es: 'Proyectos y agenda', en: 'Projects and calendar' }, url: 'https://seiler18.github.io/' },
  { id: 'iso', nombre: { es: 'Sistemas de gestión ISO', en: 'ISO management systems' }, url: 'https://seiler18.github.io/sistemas-gestion/' },
  { id: 'cv', nombre: { es: 'Currículum', en: 'Résumé' }, url: 'https://seiler18.github.io/Curriculo/' },
]

const TEXTOS = {
  es: {
    saltar: 'Saltar al contenido',
    secciones: 'Secciones',
    oscuro: 'Cambiar a modo oscuro',
    claro: 'Cambiar a modo claro',
    laminas: 'Láminas',
    contacto: 'Contacto',
    privacidad: 'Privacidad',
    lamina: 'Lámina',
    de: 'de',
    revision: 'Revisión',
    anterior: 'Sección anterior',
    siguiente: 'Sección siguiente',
    ir: 'Ir a',
    recorrer: 'Recorrer las secciones',
    ruta: 'Ruta',
    inicio: 'Inicio',
  },
  en: {
    saltar: 'Skip to content',
    secciones: 'Sections',
    oscuro: 'Switch to dark mode',
    claro: 'Switch to light mode',
    laminas: 'Sheets',
    contacto: 'Contact',
    privacidad: 'Privacy',
    lamina: 'Sheet',
    de: 'of',
    revision: 'Revision',
    anterior: 'Previous section',
    siguiente: 'Next section',
    ir: 'Go to',
    recorrer: 'Browse the sections',
    ruta: 'Breadcrumb',
    inicio: 'Home',
  },
}
/** Los textos fijos del armazón en el idioma de la página. */
export const textosDelArmazon = () => TEXTOS[idiomaActual()]

/** El botón de tema: el mismo en la cabecera y donde un sitio lo repita. */
export const botonDeTema = (textos = textosDelArmazon()) => `
  <button class="btn-icono tema-boton" type="button" data-tema-boton data-oscuro="${textos.oscuro}" data-claro="${textos.claro}" aria-label="${textos.oscuro}">
    ${icono('moon', 'luna')}${icono('sun', 'sol')}
  </button>`

/* `site.inicio`: la portada del idioma de la página, si no es la base (/en/).
   `barra: false` en un elemento del menú: no baja a la barra del celular,
   donde caben seis. `junto`: lo que va al lado del botón de tema. `lado`: una
   barra lateral; va después de «Saltar al contenido», que es lo primero que
   encuentra quien navega con el teclado. */
export function renderCabecera(site, { actual = '', textos = textosDelArmazon(), junto = '', lado = '' } = {}) {
  const inicio = site.inicio || site.base
  const enlaces = site.menu
    .map(m => {
      const href = m.href || `${inicio}#${m.id}`
      return `<li${m.barra === false ? ' class="solo-ancho"' : ''}><a href="${href}"${m.href ? '' : ` data-seccion="${m.id}"`}${m.id === actual ? ' aria-current="true"' : ''}>${icono(m.icono)}<span class="largo">${t(m.largo)}</span><span class="corto">${t(m.corto)}</span></a></li>`
    })
    .join('')
  return `
  <a class="saltar" href="#contenido">${textos.saltar}</a>
  ${lado}
  <header class="cabecera sobre-plano">
    <div class="ancho cabecera-inner">
      <a class="marca" href="${inicio}">
        ${isotipo}
        <span class="marca-nombre">${site.persona}<small>${t(site.oficio)}</small></span>
      </a>
      <nav class="menu" aria-label="${textos.secciones}"><ul>${enlaces}</ul></nav>
      ${site.accion ? boton({ tipo: 'linea', ...site.accion }) : ''}
      ${junto}
      ${botonDeTema(textos)}
    </div>
  </header>`
}

export function renderPie(site, { textos = textosDelArmazon(), extra = '' } = {}) {
  const fecha = hoyEnChile()
  const anio = fecha.slice(0, 4)
  const lamina = LAMINAS.findIndex(l => l.id === site.lamina)
  const laminas = LAMINAS.map(
    (l, i) =>
      `<li><a href="${i === lamina ? site.inicio || site.base : l.url}"${i === lamina ? ' aria-current="page"' : ''}>${i + 1}. ${t(l.nombre)}</a></li>`,
  ).join('')
  const canales = site.canales
    .map(c => `<li><a href="${c.href}"${esExterno(c.href) ? ' target="_blank" rel="noopener noreferrer me"' : ''}>${icono(c.icono)}${t(c.label)}</a></li>`)
    .join('')
  const datos = [...site.cajetin, [textos.lamina, `${lamina + 1} ${textos.de} ${LAMINAS.length}`], [textos.revision, fecha.split('-').reverse().join('-')]]
    .map(([dato, valor]) => `<div><dt>${t(dato)}</dt><dd>${t(valor)}</dd></div>`)
    .join('')
  return `
  <footer class="pie plano" id="pie">
    <div class="ancho">
      <div class="cajetin">
        <div>
          <p class="cajetin-firma">${site.persona}</p>
          <p>${t(site.firma)}</p>
          ${site.accion ? `<div class="acciones">${boton({ tipo: 'primario', ...site.accion })}</div>` : ''}
        </div>
        <nav aria-labelledby="pie-laminas"><h2 id="pie-laminas">${textos.laminas}</h2><ul>${laminas}</ul></nav>
        <div><h2>${textos.contacto}</h2><ul>${canales}</ul></div>
        <dl class="cajetin-datos">${datos}</dl>
      </div>
      ${extra}
      <div class="pie-legal">
        <p>© ${anio} ${site.persona}</p>
        <p><a href="${site.privacidad}">${textos.privacidad}</a></p>
      </div>
    </div>
  </footer>`
}

/** Cabecera + contenido + pie. */
export const marco = (site, contenido, opciones = {}) =>
  `${renderCabecera(site, opciones)}\n  <main id="contenido" tabindex="-1">${contenido}</main>${renderPie(site, opciones)}`

/** El escenario: lo que va dentro son `seccion()`. */
export const escenario = (secciones, { anterior, siguiente, ir, recorrer } = textosDelArmazon()) => `
  <div class="escenario" data-ir="${ir}">
    ${secciones.join('')}
    <template data-regla>
      <nav class="regla" aria-label="${recorrer}">
        <button class="btn-icono" type="button" data-paso="-1" aria-label="${anterior}">${icono('chevron-left')}</button>
        <ol></ol>
        <span class="regla-nombre" aria-live="polite"></span>
        <span class="regla-mas" aria-hidden="true">${icono('chevron-down')}</span>
        <button class="btn-icono" type="button" data-paso="1" aria-label="${siguiente}">${icono('chevron-right')}</button>
      </nav>
    </template>
  </div>`

/** El encabezado azul de una página que no es la portada. */
export const cabezaDeHoja = (site, { pasos, titulo, bajada, dentro = '', clase = 'texto-cabeza' }) => `
  <header class="lamina ${clase} plano">
    <div class="ancho">
      ${migas([{ nombre: textosDelArmazon().inicio, href: site.inicio || site.base }, ...pasos])}
      ${titular(titulo, { etiqueta: 'h1' })}
      ${bajada ? `<p class="bajada" data-anim="subir">${bajada}</p>` : ''}
      ${dentro}
    </div>
  </header>`

export const migas = pasos => `
  <nav aria-label="${textosDelArmazon().ruta}"><ol class="migas">${pasos
    .map((p, i) => `<li>${i === pasos.length - 1 ? `<span aria-current="page">${p.nombre}</span>` : `<a href="${p.href}">${p.nombre}</a>`}</li>`)
    .join('')}</ol></nav>`
