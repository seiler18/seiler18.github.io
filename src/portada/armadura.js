/* ============================================================
   ARMADURA — el puente de la portada, calculado

   Una armadura de cordón superior curvo, resuelta por el método matricial de
   rigidez: se arma la matriz de las barras, se fijan los apoyos y se resuelve
   una vez por cada nudo del tablero con carga unitaria. El efecto de un camión
   en cualquier punto sale de combinar esas soluciones, así que moverlo no
   vuelve a resolver nada.

   No toca el DOM: el mismo cálculo dibuja el SVG al construir el sitio y lo
   mueve después en el navegador.
   ============================================================ */

const E = 200e9 // acero, Pa
const AREA = { cordon: 0.02, alma: 0.009 } // m²
const G = 9.81

export const CAMION = { ejes: [{ dx: -1.9, t: 14 }, { dx: 2.3, t: 6 }], total: 20 }

/**
 * @param {number} tramos  Uno por año.
 * @param {{panel: number, centro: number, borde: number}} medidas  En metros.
 */
export function crearArmadura(tramos, { panel, centro, borde }) {
  const n = tramos
  const nudos = Array.from({ length: n + 1 }, (_, i) => ({ x: i * panel, y: 0 }))
  const arriba = i => n + i // nudo superior sobre el inferior i (1 … n−1)
  for (let i = 1; i < n; i++) {
    const s = (i - 1) / (n - 2)
    nudos.push({ x: i * panel, y: borde + (centro - borde) * 4 * s * (1 - s) })
  }

  const barras = []
  const barra = (a, b, tipo) => {
    const dx = nudos[b].x - nudos[a].x
    const dy = nudos[b].y - nudos[a].y
    const L = Math.hypot(dx, dy)
    barras.push({ a, b, tipo, L, c: dx / L, s: dy / L, k: (E * AREA[tipo === 'cordon' ? 'cordon' : 'alma']) / L })
  }
  for (let i = 0; i < n; i++) barra(i, i + 1, 'cordon')
  barra(0, arriba(1), 'cordon')
  for (let i = 1; i < n - 1; i++) barra(arriba(i), arriba(i + 1), 'cordon')
  barra(arriba(n - 1), n, 'cordon')
  for (let i = 1; i < n; i++) barra(i, arriba(i), 'montante')
  // Las diagonales bajan hacia el centro, para que trabajen a tracción. En el
  // tramo del medio van las dos.
  for (let i = 1; i < n - 1; i++) {
    const medio = i + 0.5 - n / 2
    if (medio <= 0.01) barra(arriba(i), i + 1, 'diagonal')
    if (medio >= -0.01) barra(arriba(i + 1), i, 'diagonal')
  }

  /* ----- Rigidez ----- */
  const gl = nudos.length * 2
  const fijos = new Set([0, 1, 2 * n + 1]) // apoyo fijo a la izquierda, móvil a la derecha
  const libres = Array.from({ length: gl }, (_, i) => i).filter(i => !fijos.has(i))
  const K = Array.from({ length: gl }, () => new Float64Array(gl))
  for (const { a, b, c, s, k } of barras) {
    const g = [2 * a, 2 * a + 1, 2 * b, 2 * b + 1]
    const v = [-c, -s, c, s]
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) K[g[i]][g[j]] += k * v[i] * v[j]
  }

  // Gauss con todos los estados de carga a la vez: 1 N en cada nudo del tablero.
  const m = libres.length
  const A = libres.map(f => {
    const fila = new Float64Array(m + n + 1)
    libres.forEach((g, j) => (fila[j] = K[f][g]))
    if (f % 2 === 1 && f <= 2 * n + 1) fila[m + (f - 1) / 2] = -1
    return fila
  })
  for (let i = 0; i < m; i++) {
    let p = i
    for (let r = i + 1; r < m; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r
    ;[A[i], A[p]] = [A[p], A[i]]
    const pivote = A[i][i]
    for (let c = i; c < A[i].length; c++) A[i][c] /= pivote
    for (let r = 0; r < m; r++) {
      const f = A[r][i]
      if (r === i || !f) continue
      for (let c = i; c < A[r].length; c++) A[r][c] -= f * A[i][c]
    }
  }
  const unitarios = Array.from({ length: n + 1 }, (_, j) => {
    const u = new Float64Array(gl)
    libres.forEach((g, i) => (u[g] = A[i][m + j]))
    return u
  })

  /**
   * El puente con el camión centrado en `x` (m).
   * @returns {{u: Float64Array, N: number[], flecha: number}} desplazamientos
   *   (m), esfuerzos (N; + tracción, − compresión) y flecha máxima (m).
   */
  function resolver(x) {
    const u = new Float64Array(gl)
    for (const eje of CAMION.ejes) {
      const p = (x + eje.dx) / panel
      if (p <= 0 || p >= n) continue
      const j = Math.floor(p)
      const f = p - j
      const P = eje.t * 1000 * G
      for (let i = 0; i < gl; i++) u[i] += P * ((1 - f) * unitarios[j][i] + f * unitarios[j + 1][i])
    }
    const N = barras.map(({ a, b, c, s, k }) => k * ((u[2 * b] - u[2 * a]) * c + (u[2 * b + 1] - u[2 * a + 1]) * s))
    let flecha = 0
    for (let i = 0; i <= n; i++) flecha = Math.max(flecha, -u[2 * i + 1])
    return { u, N, flecha }
  }

  // El mayor esfuerzo con el camión en cualquier punto: la escala de color.
  let maximo = 0
  for (let x = 0; x <= n * panel; x += panel / 2) for (const N of resolver(x).N) maximo = Math.max(maximo, Math.abs(N))

  return { tramos: n, panel, luz: n * panel, nudos, barras, resolver, maximo }
}
