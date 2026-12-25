import { caja, dibujar, isometrica, poli, r, t } from '../nucleo/trazo.js'

/* Los dibujos de las cuatro puertas y la maqueta de un proyecto sin captura. */

/** Un cimiento común y seis columnas: seis normas sobre la misma base. */
function planta() {
  const P = isometrica(17.5, 106, 50)
  const columnas = [0.75, 2.55].flatMap(y => [0.8, 3.05, 5.3].map(x => [x, y]))
  return (
    caja(P, 0, 0, 0, 7, 4, 0.42) +
    columnas
      .map(([x, y], i) => `<g class="columna" style="--c:${i}">${caja(P, x, y, 0.42, 0.75, 0.75, 1.9, 'vivo')}</g>`)
      .join('')
  )
}

/** El alzado de una página, con sus cotas. */
function alzado() {
  const tope = (x, y) => `M${x} ${y}m-4 4l8-8`
  return (
    t('M44 14H216a4 4 0 0 1 4 4V116a4 4 0 0 1-4 4H44a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4Z') +
    t('M40 30H220M50 22h.1M58 22h.1M66 22h.1') +
    `<g class="pagina">${t('M56 46H122M56 56H106', 'vivo grueso')}${t('M56 68H88V80H56Z', 'vivo')}${t('M142 42H204V82H142ZM142 82L162 60L176 74L186 66L204 82')}${t('M56 94H98V110H56ZM109 94H151V110H109ZM162 94H204V110H162Z')}</g>` +
    t(`M40 136H220${tope(40, 136)}${tope(220, 136)}M40 126V141M220 126V141`, 'fino') +
    t(`M236 14V120${tope(236, 14)}${tope(236, 120)}M226 14H241M226 120H241`, 'fino')
  )
}

/** El perfil longitudinal de un camino: el terreno, la rasante y sus estaciones. */
function perfil() {
  const rasante = x => 112 - 78 * ((x - 24) / 212) ** 1.25
  const estaciones = [24, 59, 95, 130, 165, 201, 236]
  return (
    t('M14 132H246') +
    estaciones.map((x, i) => `<g class="estacion" style="--c:${i}">${t(`M${x} 132V${r(rasante(x))}`, 'fino')}</g>`).join('') +
    t('M24 104L41 95L58 102L78 80L98 90L122 66L140 78L160 50L182 62L206 30L236 38') +
    t(poli(Array.from({ length: 22 }, (_, i) => 24 + (i * 212) / 21).map(x => [x, rasante(x)]), false), 'vivo grueso') +
    estaciones.map((x, i) => `<circle class="hito" style="--c:${i}" cx="${x}" cy="${r(rasante(x))}" r="3.2"/>`).join('')
  )
}

/** Tres capas separadas: lo que hay debajo de lo que se ve. */
function despiece() {
  const P = isometrica(21, 130, 84)
  const L = 3.5
  const capa = (n, z, dentro) =>
    `<g class="capa" style="--c:${n}">${t(poli([P(0, 0, z), P(L, 0, z), P(L, L, z), P(0, L, z)]), n === 2 ? 'vivo' : '')}${dentro}</g>`
  const linea = (z, ...tramos) => tramos.map(([a, b]) => poli([P(...a, z), P(...b, z)], false)).join('')
  const abajo = capa(0, 0, t(linea(0, ...[0.9, 1.75, 2.6].flatMap(k => [[[k, 0], [k, L]], [[0, k], [L, k]]])), 'fino'))
  const medio = capa(1, 1.55, t(linea(1.55, [[0.6, 0.8], [2.6, 0.8]], [[0.6, 1.5], [2.9, 1.5]], [[0.6, 2.2], [1.9, 2.2]], [[0.6, 2.9], [2.4, 2.9]])))
  const z = 3.1
  const codigo =
    poli([P(1.15, 1.0, z), P(0.65, 1.75, z), P(1.15, 2.5, z)], false) +
    poli([P(2.05, 0.8, z), P(1.45, 2.7, z)], false) +
    poli([P(2.35, 1.0, z), P(2.85, 1.75, z), P(2.35, 2.5, z)], false)
  const ejes = [[0, L], [L, L], [L, 0]].map(([x, y]) => poli([P(x, y, 0), P(x, y, 3.1)], false)).join('')
  return `<path class="eje" d="${ejes}"/>${abajo}${medio}${capa(2, z, t(codigo, 'vivo grueso'))}`
}

const DIBUJOS = { planta, alzado, perfil, despiece }

export const dibujo = nombre => dibujar(nombre, DIBUJOS[nombre])

/** Maqueta de una página: la vista previa de un proyecto sin captura. */
export function maqueta() {
  const x = (a, b, c, d) => `M${a} ${b}H${a + c}V${b + d}H${a}Z`
  return `<svg class="dibujo maqueta" viewBox="0 0 480 300" aria-hidden="true">${
    t(`${x(60, 34, 360, 232)}M60 60H420`) +
    t('M76 47h.1M88 47h.1M100 47h.1M330 47H404', 'grueso') +
    t('M84 96H226M84 114H196', 'vivo grueso') +
    t(x(84, 132, 62, 20), 'vivo') +
    t(`${x(262, 84, 134, 84)}M262 168L306 122L334 150L356 134L396 168`) +
    t([84, 194, 304].map(a => x(a, 192, 92, 50)).join('')) +
    t([84, 194, 304].map(a => `M${a + 12} 208H${a + 60}M${a + 12} 220H${a + 78}`).join(''), 'fino')
  }</svg>`
}
