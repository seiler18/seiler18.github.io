/* ============================================================
   NAVEGACIÓN — enlace activo y color de la cabecera
   (núcleo común: ver tokens.css)
   ============================================================ */

export function initNavegacion() {
  const cabecera = document.querySelector('.cabecera')
  const enlaces = [...document.querySelectorAll('[data-seccion]')]
  const enMenu = new Set(enlaces.map(a => a.dataset.seccion))
  const secciones = [...document.querySelectorAll('main section[id]')]
    .map(el => ({ el, menu: el.dataset.menu || el.id }))
    .filter(s => enMenu.has(s.menu))
  const zonas = [...document.querySelectorAll('.plano:not(.plano .plano)')]
  let ultima = null

  const marcar = id => {
    if (id === ultima) return
    ultima = id
    for (const a of enlaces) {
      if (a.dataset.seccion === id) a.setAttribute('aria-current', 'true')
      else a.removeAttribute('aria-current')
    }
  }

  const revisar = () => {
    pedido = 0
    const alto = cabecera?.offsetHeight ?? 0
    const cruza = zonas.some(z => {
      const r = z.getBoundingClientRect()
      return r.top <= alto / 2 && r.bottom > alto / 2
    })
    cabecera?.classList.toggle('sobre-plano', cruza)
    cabecera?.classList.toggle('con-fondo', scrollY > 12)

    if (!secciones.length) return
    const linea = innerHeight * 0.4
    // En modo escenario las diapositivas comparten sitio: manda la activa.
    const diapo = document.querySelector('body[data-escenario] .escenario > .activa')?.id
    let actual = secciones[0].menu
    for (const { el, menu } of secciones) {
      const marco = diapo && el.closest('.escenario')
      if (marco && el.id !== diapo) continue
      if ((marco || el).getBoundingClientRect().top <= linea) actual = menu
    }
    marcar(actual)
  }

  let pedido = 0
  const pedir = () => (pedido ||= requestAnimationFrame(revisar))
  addEventListener('scroll', pedir, { passive: true })
  addEventListener('resize', pedir, { passive: true })
  addEventListener('escenario:cambio', pedir)
  revisar()
}
