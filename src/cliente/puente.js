/* ============================================================
   EL PUENTE EN MOVIMIENTO

   Un camión de 20 t recorre los años. En cada cuadro se toma el estado
   calculado (src/portada/armadura.js), se dibuja la deformada y cada barra se
   pinta según trabaje a tracción o a compresión.

   El camión va solo y sigue al puntero que pasa por encima. Elegir un año (con
   un toque, un clic o el teclado) lo deja detenido ahí: es la forma de pararlo.
   Fuera de la pantalla no corre, y al volver a verse sigue solo.
   ============================================================ */

import { trayectoria } from '../data/trayectoria.js'
import { crearDibujo, tramoDe } from '../portada/dibujo.js'

const VELOCIDAD = 2.6 // m/s del dibujo: algo más de 2 s por año, lo que tarda en leerse
const EN_TIERRA = 2.4 // cuánto más rápido va fuera del puente, donde no pasa nada
const ESPERA = 2600 // ms sin tocar nada antes de seguir solo
const RESORTE = 7 // qué tan rápido alcanza al puntero
const RADIO_RUEDA = 0.45

export function initPuente() {
  const figura = document.querySelector('[data-puente]')
  if (!figura) return
  const control = figura.querySelector('.puente-control')
  const hito = figura.querySelector('[data-hito]')
  const lectura = figura.querySelector('[data-lectura]')
  const botones = [...figura.querySelectorAll('[data-tramo]')]
  const quieto = matchMedia('(prefers-reduced-motion: reduce)')

  const vistas = [...figura.querySelectorAll('.puente-svg')].map(svg => ({
    svg,
    dibujo: crearDibujo(svg.dataset.version),
    barras: [...svg.querySelectorAll('.barras line')],
    nudos: [...svg.querySelectorAll('.nudos circle')],
    camion: svg.querySelector('.camion'),
    ruedas: [...svg.querySelectorAll('.rueda > g')],
  }))
  const visible = () => vistas.find(v => v.svg.getClientRects().length) || vistas[0]

  const { luz, panel } = vistas[0].dibujo.armadura
  let x = quieto.matches ? luz - panel / 2 : -7
  let destino = null
  let fijo = false // alguien eligió un año
  let encima = false
  let tocado = 0
  let dedo = null // dónde se apoyó: nada se mueve hasta saber si elige o si baja por la página
  let tramo = -1
  let retomar = 0
  let previo = 0
  let cuadro = 0
  let giro = 0

  function pintar() {
    const vista = visible()
    const { dibujo, barras, nudos } = vista
    const { p, fuerza, flecha, camion } = dibujo.estado(x)
    dibujo.armadura.barras.forEach((b, i) => {
      const l = barras[i]
      l.setAttribute('x1', p[b.a][0].toFixed(1))
      l.setAttribute('y1', p[b.a][1].toFixed(1))
      l.setAttribute('x2', p[b.b][0].toFixed(1))
      l.setAttribute('y2', p[b.b][1].toFixed(1))
      l.setAttribute('class', fuerza[i] >= 0 ? 'traccion' : 'compresion')
      l.style.setProperty('--n', Math.abs(fuerza[i]).toFixed(2))
    })
    nudos.forEach((c, i) => {
      c.setAttribute('cx', p[i][0].toFixed(1))
      c.setAttribute('cy', p[i][1].toFixed(1))
    })
    vista.camion.setAttribute('transform', `translate(${camion.x.toFixed(1)} ${camion.y.toFixed(1)}) rotate(${camion.giro.toFixed(2)})`)
    for (const g of vista.ruedas) g.setAttribute('transform', `rotate(${giro.toFixed(0)})`)
    lectura.textContent = `flecha ${(flecha * 1000).toFixed(1).replace('.', ',')} mm`

    const nuevo = tramoDe(dibujo.armadura, x)
    if (nuevo === tramo) return
    tramo = nuevo
    const t = trayectoria[tramo]
    hito.replaceChildren(Object.assign(document.createElement('strong'), { textContent: t.anio }), ' ', Object.assign(document.createElement('span'), { textContent: t.hito }))
    control.value = tramo
    control.setAttribute('aria-valuetext', `${t.anio}: ${t.hito}`)
    botones.forEach((b, i) => (i === tramo ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')))
  }

  function mover(ahora) {
    const dt = Math.min(0.05, (ahora - previo) / 1000 || 0.016)
    previo = ahora
    const antes = x
    if (destino !== null) x += (destino - x) * (1 - Math.exp(-RESORTE * dt))
    else if (!fijo && ahora > retomar) {
      x += VELOCIDAD * (x < 0 || x > luz ? EN_TIERRA : 1) * dt
      if (x > luz + 9) x = -9
    }
    giro += (((x - antes) / RADIO_RUEDA) * 180) / Math.PI
    if (Math.abs(x - antes) > 0.001) pintar()
    if (destino !== null && Math.abs(destino - x) < 0.02 && !encima) destino = null
    cuadro = requestAnimationFrame(mover)
  }

  // `destino` se conserva: tras un toque el camión tiene que llegar.
  const soltar = () => {
    encima = false
    retomar = performance.now() + ESPERA
  }
  const llevarA = metros => {
    destino = Math.max(0, Math.min(luz, metros))
    retomar = performance.now() + ESPERA * 2
    if (!cuadro) {
      x = destino
      pintar()
    }
  }

  // El puntero, en las coordenadas del viewBox.
  const metrosDe = e => {
    const { svg, dibujo } = visible()
    const r = svg.getBoundingClientRect()
    return dibujo.aMetros(((e.clientX - r.left) / r.width) * dibujo.v.ancho)
  }
  control.addEventListener('pointerenter', e => e.pointerType === 'mouse' && (fijo = false))
  control.addEventListener('pointerdown', e => {
    tocado = performance.now()
    dedo = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY }
    if (!dedo) llevarA(metrosDe(e))
  })
  control.addEventListener('pointermove', e => {
    tocado = performance.now()
    if (dedo) {
      const [dx, dy] = [Math.abs(e.clientX - dedo.x), Math.abs(e.clientY - dedo.y)]
      if (dx < 8 || dx < dy) return
      dedo = null
    }
    if (!e.buttons && (fijo || e.pointerType !== 'mouse')) return
    encima = true
    llevarA(metrosDe(e))
  })
  control.addEventListener('pointerup', e => {
    tocado = performance.now()
    if (dedo) llevarA(metrosDe(e))
    fijo = true
  })
  control.addEventListener('pointerleave', soltar)
  // El navegador se quedó con el gesto: el dedo bajaba por la página.
  control.addEventListener('pointercancel', () => {
    dedo = null
    control.value = tramo
    soltar()
  })

  /** Al centro del año `i`, y ahí se queda. */
  const elegir = i => {
    fijo = true
    llevarA((i + 0.5) * panel)
  }
  // Enfocado y andando, un lector de pantalla leería cada año que pasa.
  control.addEventListener('focus', () => (fijo = true))
  // AvPág, RePág y el lector de pantalla cambian el valor por su cuenta. El
  // puntero también, pero a ese ya se lo siguió arriba.
  control.addEventListener('input', () => performance.now() - tocado > 400 && elegir(+control.value))
  control.addEventListener('keydown', e => {
    const pasos = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }
    const ultimo = trayectoria.length - 1
    let i = tramo
    if (e.key in pasos) i += pasos[e.key]
    else if (e.key === 'Home') i = 0
    else if (e.key === 'End') i = ultimo
    else return
    e.preventDefault()
    elegir(Math.max(0, Math.min(ultimo, i)))
  })
  botones.forEach((b, i) => {
    b.addEventListener('click', () => elegir(i))
    b.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return
      fijo = false
      llevarA((i + 0.5) * panel)
    })
  })

  const arrancar = () => {
    if (cuadro || quieto.matches) return
    fijo = false
    previo = performance.now()
    cuadro = requestAnimationFrame(mover)
  }
  const parar = () => {
    cancelAnimationFrame(cuadro)
    cuadro = 0
  }

  figura.classList.add('viva')
  pintar()
  // El camión sale cuando el puente ya está armado (la entrada, en portada.css).
  retomar = performance.now() + 1500
  new IntersectionObserver(([e]) => (e.isIntersecting ? arrancar() : parar())).observe(figura)
  document.addEventListener('visibilitychange', () => (document.hidden ? parar() : figura.getBoundingClientRect().bottom > 0 && arrancar()))
  addEventListener('resize', pintar, { passive: true })
}
