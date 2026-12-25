/* ============================================================
   DIBUJO DEL PUENTE — de los metros del cálculo a los píxeles del SVG

   Lo usan el render (que deja el puente dibujado en el HTML, visible sin
   JavaScript) y src/cliente/puente.js (que lo mueve). Hay dos versiones: la de
   pantalla ancha y la del celular, más alta en proporción porque a 390 px la
   otra quedaría de cuatro dedos de largo por medio de alto.
   ============================================================ */

import { crearArmadura } from './armadura.js'
import { trayectoria } from '../data/trayectoria.js'

/* `escala` son píxeles del viewBox por metro; `aumento`, cuántas veces se
   exagera la deformación para que se vea. */
export const VERSIONES = {
  ancho: { panel: 6, centro: 11.5, borde: 5.8, ancho: 1440, alto: 268, tablero: 206, escala: 17.2, aumento: 240, camion: 1 },
  angosto: { panel: 6, centro: 23, borde: 11, ancho: 390, alto: 176, tablero: 138, escala: 5.42, aumento: 900, camion: 0.62 },
}

export function crearDibujo(version) {
  const v = VERSIONES[version]
  const armadura = crearArmadura(trayectoria.length, v)
  const x0 = (v.ancho - armadura.luz * v.escala) / 2

  const enX = x => x0 + x * v.escala
  /** De píxeles del viewBox a metros sobre el puente. */
  const aMetros = px => (px - x0) / v.escala

  function estado(x) {
    const { u, N, flecha } = armadura.resolver(x)
    const p = armadura.nudos.map((n, i) => [
      enX(n.x + u[2 * i] * v.aumento),
      v.tablero - (n.y + u[2 * i + 1] * v.aumento) * v.escala,
    ])
    // El camión sigue la rasante deformada; fuera del puente, el terreno.
    const altura = m => {
      const t = m / armadura.panel
      if (t <= 0 || t >= armadura.tramos) return v.tablero
      const j = Math.floor(t)
      return p[j][1] + (p[j + 1][1] - p[j][1]) * (t - j)
    }
    const atras = altura(x - 2)
    const adelante = altura(x + 2)
    return {
      p,
      flecha,
      fuerza: N.map(n => n / armadura.maximo),
      camion: { x: enX(x), y: (atras + adelante) / 2, giro: (Math.atan2(adelante - atras, 4 * v.escala) * 180) / Math.PI },
    }
  }

  return { v, armadura, enX, aMetros, estado, izquierda: x0, derecha: x0 + armadura.luz * v.escala }
}

/** El año sobre el que está el camión. */
export const tramoDe = (armadura, x) => Math.max(0, Math.min(armadura.tramos - 1, Math.floor(x / armadura.panel)))
