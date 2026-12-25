/* ============================================================
   TRAZO — piezas para los dibujos técnicos (núcleo común: ver tokens.css)

   Se calculan al construir. Cada trazo lleva `pathLength="1"` y la clase `t`:
   con eso el CSS lo dibuja de cero a uno sin conocer su largo. Las caras van
   rellenas del color del papel para tapar lo que queda detrás.
   ============================================================ */

export const r = n => Math.round(n * 10) / 10
export const poli = (puntos, cierra = true) => `M${puntos.map(p => p.map(r).join(' ')).join('L')}${cierra ? 'Z' : ''}`

let paso = 0
export const t = (d, clase = '') => `<path class="t${clase ? ` ${clase}` : ''}" pathLength="1" style="--o:${paso++}" d="${d}"/>`

/** Proyección isométrica con la unidad `u` y el origen en (ox, oy). */
export const isometrica = (u, ox, oy) => (x, y, z = 0) => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u]

/** Las tres caras visibles de un prisma: frente, lado y tapa. */
export const caras = (P, x, y, z, a, b, h) => [
  poli([P(x, y + b, z), P(x + a, y + b, z), P(x + a, y + b, z + h), P(x, y + b, z + h)]),
  poli([P(x + a, y, z), P(x + a, y + b, z), P(x + a, y + b, z + h), P(x + a, y, z + h)]),
  poli([P(x, y, z + h), P(x + a, y, z + h), P(x + a, y + b, z + h), P(x, y + b, z + h)]),
]

export const caja = (P, x, y, z, a, b, h, clase = '') => caras(P, x, y, z, a, b, h).map(d => t(d, clase)).join('')

/** El marco de un dibujo. `contenido` es una función: así los trazos se numeran desde cero. */
export function dibujar(nombre, contenido, vista = '0 0 260 150') {
  paso = 0
  return `<svg class="dibujo dibujo--${nombre}" viewBox="${vista}" aria-hidden="true" data-dibujo>${contenido()}</svg>`
}
