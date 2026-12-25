import { portada } from '../data/portada.js'
import { boton, titular } from '../nucleo/html.js'
import { renderPuente } from './puente.js'

/* ============================================================
   PORTADA — quién es, qué hace y el puente

   El retrato va como un «detalle» de plano: el círculo que amplía un punto del
   dibujo, unido por una línea al tramo del año en curso.
   ============================================================ */

export const renderPortada = () => `
  <section class="portada plano" id="inicio" aria-labelledby="portada-titulo">
    <div class="ancho portada-texto">
      <div class="portada-mensaje">
        ${titular(portada.titulo, { etiqueta: 'h1', id: 'portada-titulo' })}
        <p class="bajada">${portada.bajada}</p>
        <div class="acciones">${portada.acciones.map(boton).join('')}</div>
      </div>
      <figure class="detalle">
        <div class="detalle-foto">
          <img src="${portada.foto.src}-560.webp" srcset="${portada.foto.src}-280.webp 280w, ${portada.foto.src}-560.webp 560w"
               sizes="(min-width: 992px) 280px, 132px" width="560" height="560" alt="${portada.foto.alt}" fetchpriority="high">
        </div>
        <figcaption>${portada.pie.map(partes => `<span>${partes.map(p => `<b>${p}</b>`).join(' ')}</span>`).join('')}</figcaption>
      </figure>
    </div>
    ${renderPuente()}
  </section>`
