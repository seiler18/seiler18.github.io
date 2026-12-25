/* ============================================================
   CALENDARIO — qué días se pueden pedir (sin tocar el DOM)
   ============================================================ */

import { agenda } from '../data/agenda.js'
import { feriadosDe } from './feriados.js'

const aISO = fecha => fecha.toISOString().slice(0, 10)

/**
 * Los meses que se ofrecen, cada uno con todos sus días y cuáles se pueden
 * pedir: hábiles, desde mañana y hasta `diasAnticipacion`.
 * Se calcula en UTC a mediodía para que el cambio de hora no corra un día.
 * @param {string} hoy  AAAA-MM-DD
 */
export function mesesDisponibles(hoy) {
  const [a, m, d] = hoy.split('-').map(Number)
  const ultimo = aISO(new Date(Date.UTC(a, m - 1, d + agenda.diasAnticipacion, 12)))
  const texto = (fecha, opciones) => new Intl.DateTimeFormat('es-CL', { timeZone: 'UTC', ...opciones }).format(fecha)
  const meses = []
  for (let n = 0; aISO(new Date(Date.UTC(a, m - 1 + n, 1, 12))) <= ultimo; n++) {
    const primero = new Date(Date.UTC(a, m - 1 + n, 1, 12))
    const total = new Date(Date.UTC(a, m + n, 0, 12)).getUTCDate()
    const feriados = feriadosDe(primero.getUTCFullYear())
    const dias = Array.from({ length: total }, (_, i) => {
      const fecha = new Date(Date.UTC(a, m - 1 + n, i + 1, 12))
      const iso = aISO(fecha)
      return {
        numero: i + 1,
        largo: texto(fecha, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
        libre:
          iso > hoy &&
          iso <= ultimo &&
          agenda.diasSemana.includes(fecha.getUTCDay()) &&
          !feriados.has(iso),
      }
    })
    if (!dias.some(x => x.libre)) continue
    meses.push({
      nombre: texto(primero, { month: 'long', year: 'numeric' }),
      huecos: (primero.getUTCDay() + 6) % 7, // celdas vacías antes del 1, con lunes primero
      dias,
    })
  }
  return meses
}
