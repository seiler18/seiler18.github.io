/* ============================================================
   PIEZAS DE HTML — funciones puras que devuelven texto

   No tocan el DOM: corren igual en Node (el prerender y `npm run check`) y
   en el navegador. (núcleo común: ver tokens.css)
   ============================================================ */

import { t } from './idioma.js'

/** Escapa un dato que va a un atributo o que no debe leerse como HTML. */
export const escapar = texto =>
  String(texto).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

/** Quita las etiquetas: para metadatos hechos con un texto que trae negritas. */
export const sinEtiquetas = html => String(html).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()

/* Siluetas, no trazos. La red X no está: `x` es el aspa de cerrar. */
const MARCAS = new Set(['linkedin', 'github', 'gitlab', 'whatsapp', 'instagram', 'facebook', 'youtube'])

/**
 * Un icono del juego de iconos.js. El dibujo se incluye una sola vez por
 * página (paginas-vite.js junta los que se usan), aquí solo se lo nombra.
 */
export const icono = (nombre, clase = '') =>
  `<svg class="icono${MARCAS.has(nombre) ? ' icono--marca' : ''}${clase ? ` ${clase}` : ''}" aria-hidden="true" focusable="false"><use href="#i-${nombre}"></use></svg>`

/** Atributos de un enlace que sale del sitio. */
const FUERA = ' target="_blank" rel="noopener noreferrer"'
const OTRA_PESTANA = { es: ' (se abre en otra pestaña)', en: ' (opens in a new tab)' }

export const esExterno = href => /^https?:/.test(href)

/** Botón que es un enlace. `tipo`: 'primario' | 'linea' | 'texto'. */
export const boton = ({ label, href, icono: i, tipo = 'primario', externo, clase = '', atributos = '' }) =>
  `<a class="btn btn--${tipo}${clase ? ` ${clase}` : ''}" href="${escapar(href)}"${externo ? FUERA : ''}${atributos ? ` ${atributos}` : ''}>` +
  `${i ? icono(i) : ''}<span>${t(label)}</span>${externo ? `<span class="solo-lector">${t(OTRA_PESTANA)}</span>` : ''}</a>`

/** Enlace en línea que respeta si sale del sitio. */
export const enlace = (label, href, externo = esExterno(href)) =>
  `<a href="${escapar(href)}"${externo ? FUERA : ''}>${label}</a>`

/**
 * A dónde va un formulario que se envía sin JavaScript, o antes de que cargue
 * su módulo: directo a FormSubmit. Sin esto la página se recargaba con todo lo
 * escrito en la dirección.
 */
export const envioDirecto = buzon => `action="https://formsubmit.co/${buzon}" method="post"`

/** El asunto de ese envío y la trampa para robots, que una persona no ve. */
export const camposOcultos = asunto =>
  `<input type="hidden" name="_subject" value="${escapar(asunto)}"><input type="hidden" name="_template" value="table">` +
  '<input class="trampa" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">'

/**
 * Titular que entra palabra por palabra. Cada palabra va en su propia caja;
 * el espacio queda fuera para que el renglón se parta igual que un texto
 * normal y el lector de pantalla lo lea de corrido.
 */
export function titular(texto, { etiqueta = 'h2', id = '', clase = '' } = {}) {
  const palabras = texto
    .split(' ')
    .map((p, i) => `<span class="palabra"><span style="--p:${i}">${p}</span></span>`)
    .join(' ')
  return `<${etiqueta}${id ? ` id="${id}"` : ''}${clase ? ` class="${clase}"` : ''} data-titular>${palabras}</${etiqueta}>`
}

/** Rótulo + titular + bajada, centrados. */
export const encabezado = ({ rotulo, titulo, bajada, id, etiqueta = 'h2' }) => `
  <header class="encabezado">
    ${rotulo ? `<p class="rotulo" data-anim="aparecer">${rotulo}</p>` : ''}
    ${titular(titulo, { etiqueta, id })}
    ${bajada ? `<p class="bajada" data-anim="subir" style="--orden:2">${bajada}</p>` : ''}
  </header>`

/** Una sección del mapa. `menu`: el enlace que se marca si ella no tiene el suyo. */
export const seccion = ({ id, nombre, clase = '', contenido, menu, ...cabeza }) => `
  <section class="seccion${clase ? ` ${clase}` : ''}" id="${id}" data-diapo="${escapar(nombre)}"${menu ? ` data-menu="${menu}"` : ''} aria-labelledby="${id}-titulo">
    <div class="ancho">
      ${encabezado({ ...cabeza, id: `${id}-titulo` })}
      ${contenido}
    </div>
  </section>`

/**
 * Imagen con dos tamaños. `src` va sin extensión: existen `src-480.webp` y
 * `src-960.webp`. Con ancho y alto para que no salte la página al cargar.
 */
export const captura = ({ base, src, alt, ancho = 960, alto = 600, medidas = '(min-width: 992px) 600px, 92vw', prioridad = false }) =>
  `<img src="${base}${src}-960.webp" srcset="${base}${src}-480.webp 480w, ${base}${src}-960.webp 960w" sizes="${medidas}"` +
  ` width="${ancho}" height="${alto}" alt="${escapar(alt)}"${prioridad ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`
