/* ============================================================
   ENTRADAS — pone `.visto` cuando algo aparece en pantalla
   (núcleo común: ver tokens.css)

   Solo corre si public/arranque.js puso `con-js`: sin JavaScript, sin
   IntersectionObserver o con «menos movimiento», todo se ve desde el principio.
   ============================================================ */

export function initRevelar() {
  if (!document.documentElement.classList.contains('con-js')) return
  const pendientes = document.querySelectorAll('[data-anim], [data-titular], [data-dibujo]')

  const vigia = new IntersectionObserver(
    entradas => {
      for (const e of entradas) {
        // Un bloque más alto que la pantalla nunca llega al 15 % visible.
        if (!e.isIntersecting || (e.intersectionRatio < 0.15 && e.intersectionRect.height < innerHeight * 0.25)) continue
        e.target.classList.add('visto')
        vigia.unobserve(e.target)
      }
    },
    { threshold: [0, 0.15, 0.4] },
  )
  for (const el of pendientes) vigia.observe(el)

  // Quien llega con el tabulador no espera a la animación.
  addEventListener('focusin', e => {
    for (let n = e.target; n && n !== document.body; n = n.parentElement) if (n.matches('[data-anim]')) n.classList.add('visto')
  })
  addEventListener('beforeprint', () => pendientes.forEach(el => el.classList.add('visto')))
}
