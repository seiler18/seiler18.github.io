import { proyectos, seccionProyectos } from '../data/proyectos.js'
import { captura, icono, seccion } from '../nucleo/html.js'
import { maqueta } from './dibujos.js'

/* ============================================================
   PROYECTOS — la lista y, al lado, la vista previa (escritorio)

   Cada fila es un enlace de verdad, así que sin JavaScript funciona igual: se
   ve la primera vista previa y las filas llevan a su página. En el celular no
   hay vista previa; cada fila lleva su miniatura.
   ============================================================ */

export const BASE_IMG = '/assets/img/proyectos/'

const destino = p => (p.ficha ? { href: `/proyectos/${p.slug}/`, extra: '' } : { href: p.enlace.href, extra: ' target="_blank" rel="noopener noreferrer"' })

const fila = (p, i) => {
  const { href, extra } = destino(p)
  return `
    <li data-anim="subir" style="--orden:${i * 0.6}">
      <a class="obra${i ? '' : ' activa'}" href="${href}"${extra} data-obra="${p.slug}">
        <span class="obra-mini plano milimetrado">${
          p.imagen ? `<img src="${BASE_IMG}${p.slug}-480.webp" width="480" height="300" alt="" loading="lazy" decoding="async">` : icono(p.icono)
        }</span>
        ${icono(p.icono, 'obra-icono')}
        <span class="obra-texto"><strong>${p.nombre}</strong><span>${p.titular}</span></span>
        ${icono(p.ficha ? 'arrow-right' : 'arrow-up-right', 'obra-flecha')}
      </a>
    </li>`
}

const vista = (p, i) => `
    <div class="vista${i ? '' : ' activa'}" data-vista="${p.slug}">
      <div class="vista-marco plano milimetrado">${
        p.imagen ? captura({ base: BASE_IMG, src: p.slug, alt: '', medidas: '(min-width: 1300px) 640px, 48vw' }) : maqueta()
      }</div>
      <p>${p.resumen}</p>
      <ul class="etiquetas">${p.claves.map(c => `<li>${c}</li>`).join('')}</ul>
    </div>`

export const listaProyectos = () => `
  <div class="obras" data-obras>
    <ol class="obras-lista">${proyectos.map(fila).join('')}</ol>
    <div class="obras-vista" aria-hidden="true" data-anim="escala" style="--orden:2">${proyectos.map(vista).join('')}</div>
  </div>`

export const renderProyectos = () =>
  seccion({ id: 'proyectos', nombre: 'Proyectos', ...seccionProyectos, contenido: listaProyectos() })
