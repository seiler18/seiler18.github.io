/** La fecha de hoy EN CHILE (AAAA-MM-DD), esté donde esté el visitante o el
 *  servidor que construye. `toISOString()` da la de Londres: de noche, mañana. */
export const hoyEnChile = (ahora = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago' }).format(ahora)
