/* ============================================================
   DOCUMENTO — la cabeza de cada página y el armado del HTML final
   (núcleo común: ver tokens.css)

   Una página es un objeto:

     ruta         '/', '/proyectos/vigia/', '/404.html'
     titulo       <title> completo, hasta ~60 caracteres
     descripcion  hasta ~155 caracteres
     cuerpo       función que devuelve el HTML del <body>
     datos        bloques JSON-LD (opcional)
     imagen       { src, alt } para redes; por defecto, la del sitio
     tipo         'website' | 'article' | 'profile'
     indexar      false = fuera del sitemap y con noindex
     modificado   AAAA-MM-DD, para el sitemap
     idioma       'es' por defecto
     alternas     { es: '/', en: '/en/' }
     origenes     lo que esta página carga de afuera, además de `site.origenes`
   ============================================================ */

import { ICONOS } from './iconos.js'
import { escapar } from './html.js'
import { fijarIdioma, t } from './idioma.js'

/** URL absoluta de una ruta del sitio. */
export const absoluta = (site, ruta = '/') => new URL(ruta.replace(/^\//, ''), site.url).href

/* GitHub Pages no deja poner cabeceras HTTP: la política va en <meta>.
   · Los scripts, solo del propio sitio y sin nada en línea: un HTML inyectado
     no llega a ejecutar nada. `require-trusted-types-for` cierra además el
     camino de `innerHTML` en los navegadores que lo entienden.
   · `style-src-attr` admite `style="--orden:2"`, que solo pasa variables.
   · Un servicio nuevo (un video, un mapa) se declara en `site.origenes`, o el
     navegador lo bloquea sin más señal que una línea en la consola.
   · `frame-ancestors` no se pone: dentro de <meta> el navegador lo ignora. */
/* `scripts` abre además lo que un servicio de terceros exige (código en línea,
   sin Trusted Types): va solo en la página que lo usa, nunca en `site`. */
export function politica(site, pagina = {}) {
  const o = { ...site.origenes, ...pagina.origenes }
  const junta = (...x) => x.flat(2).filter(Boolean).join(' ')
  return [
    "default-src 'self'",
    `script-src ${junta("'self'", o.scripts?.length && ["'unsafe-inline'", o.scripts])}`,
    "style-src 'self' 'unsafe-inline'",
    `style-src-elem ${junta("'self'", o.estilos?.length && ["'unsafe-inline'", o.estilos])}`,
    "style-src-attr 'unsafe-inline'",
    `img-src ${junta("'self' data:", o.imagenes)}`,
    `font-src ${junta("'self'", o.letras)}`,
    `connect-src ${junta("'self'", o.conectar)}`,
    `form-action ${junta("'self'", o.formularios)}`,
    `frame-src ${o.marcos?.length ? junta(o.marcos) : "'none'"}`,
    "object-src 'none'",
    "base-uri 'none'",
    !o.scripts?.length && "require-trusted-types-for 'script'",
    'upgrade-insecure-requests',
  ].filter(Boolean).join('; ')
}

/* `<` escapado: un texto con «</script>» dentro cerraría el bloque. */
const jsonld = datos => `<script type="application/ld+json">${JSON.stringify(datos).replace(/</g, '\\u003c')}</script>`

function cabeza(pagina, site, produccion) {
  const url = absoluta(site, pagina.ruta)
  const imagen = pagina.imagen || site.imagen
  const urlImagen = absoluta(site, imagen.src)
  const m = (atributo, nombre, valor) => `<meta ${atributo}="${nombre}" content="${escapar(valor)}">`
  const datos = (pagina.datos || []).filter(Boolean)
  return [
    produccion && `<meta http-equiv="Content-Security-Policy" content="${politica(site, pagina)}">`,
    `<title>${escapar(pagina.titulo)}</title>`,
    m('name', 'description', pagina.descripcion),
    m('name', 'author', site.persona),
    pagina.indexar === false ? m('name', 'robots', 'noindex') : `<link rel="canonical" href="${url}">`,
    ...Object.entries(pagina.alternas || {}).map(([l, r]) => `<link rel="alternate" hreflang="${l}" href="${absoluta(site, r)}">`),
    m('name', 'referrer', 'strict-origin-when-cross-origin'),
    m('name', 'theme-color', site.colorBarra),
    m('property', 'og:type', pagina.tipo || 'website'),
    m('property', 'og:locale', pagina.idioma === 'en' ? 'en_US' : 'es_CL'),
    m('property', 'og:site_name', t(site.nombre)),
    m('property', 'og:title', pagina.titulo),
    m('property', 'og:description', pagina.descripcion),
    m('property', 'og:url', url),
    m('property', 'og:image', urlImagen),
    m('property', 'og:image:width', 1200),
    m('property', 'og:image:height', 630),
    m('property', 'og:image:alt', t(imagen.alt)),
    m('name', 'twitter:card', 'summary_large_image'),
    ...datos.map(d => jsonld({ '@context': 'https://schema.org', ...d })),
  ]
    .filter(Boolean)
    .join('\n  ')
}

/** Las migas de una página, para buscadores: [['Inicio', '/'], ['Proyectos', '/proyectos/']]. */
export const datosMigas = (site, pasos) => ({
  '@type': 'BreadcrumbList',
  itemListElement: pasos.map(([name, ruta], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absoluta(site, ruta) })),
})

/** Junta en un solo <svg> los iconos que la página nombra. */
export function hojaDeIconos(html) {
  const usados = [...new Set([...html.matchAll(/href="#i-([\w-]+)"/g)].map(x => x[1]))]
  const simbolos = usados.map(n => {
    if (!ICONOS[n]) throw new Error(`No existe el icono «${n}» en src/nucleo/iconos.js`)
    return `<symbol id="i-${n}" viewBox="${ICONOS[n][0]}">${ICONOS[n][1]}</symbol>`
  })
  return simbolos.length ? `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${simbolos.join('')}</svg>` : ''
}

/* «ISO 9001» y «99 %» no se parten entre dos renglones. Un texto que es solo el
   nombre de la norma queda libre: en una columna angosta tiene que partirse. */
const juntar = html =>
  html.replace(/(<(?!script|style|option|textarea)[^>]*>)([^<]+)/g, (todo, etiqueta, texto) =>
    /^\s*ISO(\/IEC)? [\d-]+\s*$/.test(texto) ? todo : etiqueta + texto.replace(/(ISO|IEC|NCh) (?=\d)|(\d) (?=%)/g, '$1$2\u00a0'))

/** Rellena la cáscara (index.html) con una página. */
export function componer(cascara, pagina, site, produccion) {
  fijarIdioma(pagina.idioma)
  const cuerpo = juntar(pagina.cuerpo())
  return cascara
    .replace('<html lang="es"', () => `<html lang="${pagina.idioma || 'es'}"`)
    .replace('<!--cabeza-->', () => cabeza(pagina, site, produccion))
    .replace('<!--iconos-->', () => hojaDeIconos(cuerpo))
    .replace('<!--cuerpo-->', () => cuerpo)
}

/* ----------------------- ARCHIVOS PARA RASTREADORES ----------------------- */

export function sitemap(paginas, site) {
  const filas = paginas
    .filter(p => p.indexar !== false)
    .map(p => {
      const alternas = Object.entries(p.alternas || {})
        .map(([l, r]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${absoluta(site, r)}"/>`)
        .join('')
      return `  <url>\n    <loc>${absoluta(site, p.ruta)}</loc>${p.modificado ? `\n    <lastmod>${p.modificado}</lastmod>` : ''}${alternas}\n  </url>`
    })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${filas.join('\n')}\n</urlset>\n`
}
