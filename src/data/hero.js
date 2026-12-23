/* ============================================================
   PORTADA DEL HUB

   La bajada nombra las tres cosas en el mismo orden en que aparecen las
   tarjetas de abajo. No es casual: quien lee la frase ya sabe qué va a
   encontrar al bajar, y eso ahorra el segundo de desconcierto que hace que
   la gente cierre la pestaña.
   ============================================================ */

import { proyectos } from './proyectos.js'

// Primer empleo. Las cifras se calculan para que no envejezcan.
const PRIMER_ANIO = 2016

export const hero = {
  foto: { src: 'assets/img/jesus.webp', alt: 'Jesús Seiler' },
  antetitulo: 'Puerto Montt, Chile',
  bajada:
    'Auditor interno ISO y desarrollador. Sistemas de gestión, software y sitios web con el mismo criterio.',

  acciones: [
    { label: 'Agendar 20 minutos', href: '#agenda', icon: 'fa-solid fa-calendar-check' },
    { label: 'Ver en qué trabajo', href: '#trabajo', icon: 'fa-solid fa-arrow-down' },
  ],

  cinta: [
    { dato: '6', pie: 'normas ISO como auditor interno' },
    { dato: String(new Date().getFullYear() - PRIMER_ANIO), pie: 'años de trayectoria' },
    { dato: String(proyectos.items.length), pie: 'proyectos publicados' },
  ],

  siguiente: 'trabajo',
}
