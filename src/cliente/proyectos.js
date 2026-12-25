/* ============================================================
   VISTA PREVIA — sigue a la fila que se señala

   La captura nueva se descubre encima de la anterior. Se espera a que esté
   decodificada: si no, el barrido descubriría un marco vacío.
   ============================================================ */

const TOPE_ESPERA = 500

export function initProyectos() {
  const caja = document.querySelector('[data-obras]')
  const filas = [...caja.querySelectorAll('[data-obra]')]
  const vistas = new Map([...caja.querySelectorAll('[data-vista]')].map(v => [v.dataset.vista, v]))
  let actual = filas[0].dataset.obra
  let pedida = actual

  async function mostrar(slug) {
    if (slug === pedida) return
    pedida = slug
    const vista = vistas.get(slug)
    filas.forEach(f => f.classList.toggle('activa', f.dataset.obra === slug))
    vista.classList.add('lista')
    const img = vista.querySelector('img')
    if (img) {
      img.loading = 'eager'
      await Promise.race([img.decode().catch(() => {}), new Promise(ok => setTimeout(ok, TOPE_ESPERA))])
    }
    if (pedida !== slug) return
    for (const [s, v] of vistas) {
      v.classList.toggle('previa', s === actual)
      v.classList.toggle('activa', s === slug)
    }
    actual = slug
  }

  for (const f of filas) {
    f.addEventListener('pointerenter', e => e.pointerType === 'mouse' && mostrar(f.dataset.obra))
    f.addEventListener('focus', () => mostrar(f.dataset.obra))
  }
}
