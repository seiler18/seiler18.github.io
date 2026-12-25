/* ============================================================
   FERIADOS DE CHILE — calculados, no listados

   La agenda ofrece los próximos noventa días contados desde hoy, aunque el
   sitio lleve un año sin publicarse. Con una lista por año, en enero volvería
   a ofrecer un feriado.
   ============================================================ */

const FIJOS = ['01-01', '05-01', '05-21', '07-16', '08-15', '09-18', '09-19', '11-01', '12-08', '12-25']
const DIA = 864e5
const [DOMINGO, LUNES, MARTES, MIERCOLES, JUEVES, VIERNES] = [0, 1, 2, 3, 4, 5]

const enUTC = (anio, mes, dia) => new Date(Date.UTC(anio, mes - 1, dia, 12))
const correr = (fecha, dias) => new Date(fecha.getTime() + dias * DIA)

/** Domingo de Pascua en el calendario gregoriano (Meeus). */
function pascua(anio) {
  const a = anio % 19
  const b = Math.floor(anio / 100)
  const c = anio % 100
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return enUTC(anio, Math.floor(n / 31), (n % 31) + 1)
}

/** El día del solsticio de junio en la hora de Chile, que cae 20 o 21. */
function solsticio(anio) {
  const conocido = Date.UTC(2027, 5, 21, 14, 11)
  const chile = new Date(conocido + (anio - 2027) * 365.24219 * DIA - 4 * 36e5)
  return enUTC(anio, 6, chile.getUTCDate())
}

/** Ley 19.668: de martes a jueves pasa al lunes de esa semana; un viernes, al siguiente. */
function alLunes(fecha) {
  const d = fecha.getUTCDay()
  if (d >= MARTES && d <= JUEVES) return correr(fecha, LUNES - d)
  return d === VIERNES ? correr(fecha, 3) : fecha
}

/** Los feriados de un año, en AAAA-MM-DD. */
export function feriadosDe(anio) {
  const evangelico = enUTC(anio, 10, 31)
  const moviles = [
    correr(pascua(anio), -2), // Viernes Santo
    solsticio(anio), // Pueblos Indígenas, ley 21.357
    alLunes(enUTC(anio, 6, 29)),
    alLunes(enUTC(anio, 10, 12)),
    correr(evangelico, { [MARTES]: -4, [MIERCOLES]: 2 }[evangelico.getUTCDay()] || 0), // ley 20.299
  ]
  if (enUTC(anio, 1, 1).getUTCDay() === DOMINGO) moviles.push(enUTC(anio, 1, 2)) // ley 20.983
  // Fiestas Patrias: el día que queda suelto (leyes 20.215 y 20.983).
  const dieciocho = enUTC(anio, 9, 18).getUTCDay()
  if (dieciocho === MARTES || dieciocho === 6) moviles.push(enUTC(anio, 9, 17))
  if (dieciocho === MIERCOLES) moviles.push(enUTC(anio, 9, 20))
  return new Set([...FIJOS.map(f => `${anio}-${f}`), ...moviles.map(f => f.toISOString().slice(0, 10))])
}
