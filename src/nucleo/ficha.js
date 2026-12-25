import { migas } from './armazon.js'
import { absoluta } from './documento.js'
import { boton, escapar, esExterno, titular } from './html.js'
import { autoria } from './persona.js'

/* ============================================================
   FICHA DE UN PROYECTO — la usan el hub y el currículum
   (núcleo común: ver tokens.css)

   `imagen.base`: la ruta sin medida ni extensión; existen -480, -960 y -1600,
   en 16:10. Una parte sin datos no deja hueco.
   ============================================================ */

const foto = ({ base, alt = '' }, medidas, extra) =>
  `<img src="${base}-960.webp" srcset="${[480, 960, 1600].map(n => `${base}-${n}.webp ${n}w`).join(', ')}" sizes="${medidas}" width="1600" height="1000" alt="${escapar(alt)}" ${extra}>`

const lista = (filas, clase) =>
  `<ul class="${clase}">${filas.map(([t, d], i) => `<li data-anim="subir" style="--orden:${i % 3}"><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>`

const pares = filas => filas.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')

/** `siguiente`: el proyecto que se ofrece al final, { nombre, titular, href, imagen }. */
export function fichaDeProyecto({ pasos, nombre, titular: bajada, imagen, ficha: f, siguiente }) {
  const { funciones = 'Qué hace', decisiones = 'Decisiones técnicas' } = f.titulos || {}
  return `
  <article>
    <header class="lamina obra-cabeza plano">
      <div class="ancho">
        ${migas([...pasos, { nombre }])}
        <div class="obra-cabeza-inner">
          <div>
            ${titular(f.encabezado || nombre, { etiqueta: 'h1' })}
            <p class="bajada" data-anim="subir">${bajada}</p>
            <div class="acciones" data-anim="subir" style="--orden:1">${f.enlaces.map(e => boton({ externo: esExterno(e.href), ...e })).join('')}</div>
          </div>
          <dl class="datos" data-anim="aparecer" style="--orden:3">${pares(f.datos)}</dl>
        </div>
      </div>
    </header>

    <div class="ancho obra-captura" data-anim="subir" style="--orden:2">
      <div class="marco">${foto(imagen, '(min-width: 1300px) 1240px, 94vw', 'fetchpriority="high"')}</div>
    </div>

    ${
      f.problema
        ? `<section class="hoja-seccion">
      <div class="ancho obra-porque">
        <div data-anim="subir"><h2>Por qué lo hice</h2><p>${f.problema}</p></div>
        <dl class="cifras" data-anim="lateral" style="--orden:2">${f.cifras.map(([d, t]) => `<div class="cifra"><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
      </div>
    </section>`
        : ''
    }

    <section class="hoja-seccion hoja-seccion--tono">
      <div class="ancho">
        ${titular(funciones)}
        ${lista(f.funciones, 'rejilla rejilla--fichas')}
      </div>
    </section>

    <section class="hoja-seccion">
      <div class="ancho">
        ${titular(decisiones)}
        ${lista(f.decisiones, 'especificaciones')}
        ${f.stack ? `<div class="obra-pila" data-anim="subir"><h3>Hecho con</h3><ul class="etiquetas">${f.stack.map(s => `<li>${s}</li>`).join('')}</ul></div>` : ''}
      </div>
    </section>
  </article>

  <aside class="plano" aria-label="Proyecto siguiente">
    <div class="ancho siguiente">
      <div>
        <p class="rotulo rotulo--suelto">Siguiente proyecto</p>
        <h2><a href="${siguiente.href}">${siguiente.nombre}</a></h2>
        <p class="bajada">${siguiente.titular}</p>
      </div>
      ${foto({ base: siguiente.imagen.base }, '(min-width: 860px) 384px, 92vw', 'loading="lazy" decoding="async"')}
    </div>
  </aside>`
}

/** Los datos estructurados de la ficha. `sistema`: dónde corre. `descarga`: solo si se baja gratis. */
export const datosDeFicha = (site, ruta, { nombre, imagen, ficha: f }) => ({
  '@type': 'SoftwareApplication',
  '@id': `${absoluta(site, ruta)}#app`,
  name: nombre,
  description: f.descripcion,
  applicationCategory: f.tipo,
  operatingSystem: f.sistema,
  url: absoluta(site, ruta),
  image: new URL(`${imagen.base}-1600.webp`, site.url).href,
  author: autoria,
  inLanguage: 'es',
  ...(f.descarga ? { downloadUrl: f.descarga, offers: { '@type': 'Offer', price: '0', priceCurrency: 'CLP' } } : {}),
})
