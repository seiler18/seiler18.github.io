import { trayectoria } from '../data/trayectoria.js'
import { camion } from '../nucleo/camion.js'
import { crearDibujo } from '../portada/dibujo.js'

/* ============================================================
   EL PUENTE DE LA PORTADA (HTML y SVG)

   Sale dibujado y calculado desde el build, con el camión sobre el año en
   curso. src/cliente/puente.js lo pone en movimiento.

   Se maneja con un control deslizante nativo, invisible y del tamaño del
   dibujo: con eso funciona con el dedo, con las flechas del teclado y con
   lector de pantalla sin código propio.
   ============================================================ */

const r = n => Math.round(n * 10) / 10

function svg(version) {
  const d = crearDibujo(version)
  const { v, armadura } = d
  const { p, fuerza, camion: c } = d.estado(armadura.luz - armadura.panel / 2)
  const y = v.tablero
  const ancha = version === 'ancho'
  const orden = b => Math.abs((armadura.nudos[b.a].x + armadura.nudos[b.b].x) / 2 - armadura.luz / 2) / (armadura.luz / 2)

  const barras = armadura.barras
    .map(
      (b, i) =>
        `<line x1="${r(p[b.a][0])}" y1="${r(p[b.a][1])}" x2="${r(p[b.b][0])}" y2="${r(p[b.b][1])}" pathLength="1"` +
        ` class="${fuerza[i] >= 0 ? 'traccion' : 'compresion'}" style="--n:${Math.abs(fuerza[i]).toFixed(2)};--o:${(1 - orden(b)).toFixed(2)}"/>`,
    )
    .join('')
  const nudos = p.map(q => `<circle cx="${r(q[0])}" cy="${r(q[1])}" r="${ancha ? 3 : 2}"/>`).join('')

  // Estribos: el corte del terreno, con el achurado que lo distingue del aire.
  const fondo = v.alto + 1
  const talud = ancha ? 44 : 13
  const banco = ancha ? 24 : 15
  const estribo = (x, s) => {
    const suelo = y + 7
    const lejos = x - s * v.ancho
    const rayas = Array.from({ length: ancha ? 26 : 9 }, (_, i) => `M${r(x - s * (14 + i * 17))} ${suelo + 5}l-9 9`).join('')
    return (
      `<path class="terreno" d="M${lejos} ${suelo}H${x - s * 5}V${suelo + banco}H${x + s * 10}L${x + s * (10 + talud)} ${fondo}H${lejos}Z"/>` +
      `<path class="achurado" d="${rayas}"/>`
    )
  }
  const agua = (dy, m) => `M${d.izquierda + talud * m} ${y + dy}H${d.derecha - talud * m}`

  return `
  <svg class="puente-svg puente-svg--${version}" viewBox="0 0 ${v.ancho} ${v.alto}" aria-hidden="true" data-version="${version}">
    ${estribo(d.izquierda, 1)}${estribo(d.derecha, -1)}
    <path class="agua" d="${ancha ? agua(38, 1.6) + agua(44, 2.6) : agua(24, 2) + agua(28, 4)}"/>
    <g class="barras">${barras}</g>
    <g class="nudos">${nudos}</g>
    <g class="apoyos"><path d="M${d.izquierda} ${y + 3}l-7 11h14z"/><circle cx="${d.derecha}" cy="${y + 8}" r="5"/></g>
    <g class="camion" transform="translate(${r(c.x)} ${r(c.y)}) rotate(${r(c.giro)})">${camion(v.camion)}</g>
  </svg>`
}

export function renderPuente() {
  const ultimo = trayectoria.length - 1
  const hoy = trayectoria[ultimo]
  const anios = trayectoria
    .map(
      (t, i) =>
        `<li><button type="button" data-tramo="${i}" tabindex="-1"${i === ultimo ? ' aria-current="step"' : ''} aria-label="${t.anio}: ${t.hito}"><span>${t.anio}</span></button></li>`,
    )
    .join('')
  return `
  <figure class="puente" data-puente>
    <div class="puente-lienzo">
      ${svg('ancho')}
      ${svg('angosto')}
      <input class="puente-control" type="range" min="0" max="${ultimo}" step="1" value="${ultimo}"
             aria-label="Recorrer la trayectoria año por año" aria-valuetext="${hoy.anio}: ${hoy.hito}">
    </div>
    <ol class="puente-anios" style="--tramos:${trayectoria.length}">${anios}</ol>
    <figcaption class="puente-hito">
      <p data-hito><strong>${hoy.anio}</strong> <span>${hoy.hito}</span></p>
      <p class="puente-lectura"><span class="muestra muestra--traccion">tracción</span><span class="muestra muestra--compresion">compresión</span><span data-lectura></span></p>
    </figcaption>
  </figure>`
}
