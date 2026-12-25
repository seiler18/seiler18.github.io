/* ============================================================
   TEMA CLARO / OSCURO (núcleo común: ver tokens.css)

   `data-tema="oscuro"` en <html>; sin atributo, claro. Claro por defecto y sin
   seguir al sistema: es el tema con el que se presenta el sitio.

   La clave es la misma en los tres sitios, que comparten origen: quien elige
   oscuro en uno lo encuentra oscuro en los otros. Al cargar la aplica
   public/arranque.js, antes de pintar; si cambia aquí, cambia allá.
   ============================================================ */

const CLAVE = 'seiler18:tema'
const COLOR_BARRA = { claro: '#0a2b45', oscuro: '#06182a' } // --plano de cada tema

const raiz = document.documentElement
const actual = () => (raiz.dataset.tema === 'oscuro' ? 'oscuro' : 'claro')

// Dice lo que HARÁ, no lo que hay.
function rotular() {
  const oscuro = actual() === 'oscuro'
  for (const b of document.querySelectorAll('[data-tema-boton]')) {
    const texto = oscuro ? b.dataset.claro : b.dataset.oscuro
    b.setAttribute('aria-label', texto)
    b.title = texto
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLOR_BARRA[actual()])
}

function aplicar(tema) {
  if (tema === 'oscuro') raiz.dataset.tema = 'oscuro'
  else delete raiz.dataset.tema
  try {
    localStorage.setItem(CLAVE, tema)
  } catch {
    // Almacenamiento bloqueado: cambia igual, solo que no se recuerda.
  }
  rotular()
  dispatchEvent(new CustomEvent('tema:cambio', { detail: tema }))
}

function alternar(evento) {
  const nuevo = actual() === 'oscuro' ? 'claro' : 'oscuro'
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !document.startViewTransition) return aplicar(nuevo)

  // El círculo sale del botón y llega a la esquina más lejana.
  const r = evento.currentTarget.getBoundingClientRect()
  const x = r.left + r.width / 2
  const y = r.top + r.height / 2
  raiz.style.setProperty('--tema-x', `${x}px`)
  raiz.style.setProperty('--tema-y', `${y}px`)
  raiz.style.setProperty('--tema-r', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`)
  raiz.dataset.cambiandoTema = ''
  document.startViewTransition(() => aplicar(nuevo)).finished.finally(() => delete raiz.dataset.cambiandoTema)
}

export function initTema() {
  rotular()
  for (const b of document.querySelectorAll('[data-tema-boton]')) b.addEventListener('click', alternar)
  // Atrás puede devolver la página tal como quedó, con el tema de antes.
  addEventListener('pageshow', e => {
    if (!e.persisted) return
    try {
      const guardado = localStorage.getItem(CLAVE)
      if (guardado && guardado !== actual()) aplicar(guardado)
    } catch {
      // Almacenamiento bloqueado: no hay nada que recuperar.
    }
  })
}
