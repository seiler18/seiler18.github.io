/* ============================================================
   ESCENARIO — las secciones de en medio, como diapositivas (escritorio)
   (núcleo común: ver tokens.css)

   Portada → escenario → pie es un solo recorrido: un gesto lleva de la
   portada al escenario y otro del escenario al pie, con la misma curva y la
   misma duración que el paso entre diapositivas. Es la versión que Jesús pidió
   para Seregenera el 2026-12-02, llevada aquí a JavaScript sin framework.

   SOLO DESDE 992 PX. En el celular una diapositiva que además se desplaza
   hacia abajo obliga a elegir entre dos gestos que compiten.

   SE NAVEGA con la regla de abajo, las teclas ← →, AvPág / RePág / espacio al
   llegar al borde, la rueda o el trackpad, el dedo en una tableta y cualquier
   enlace `#ancla`. La dirección sigue a la diapositiva.

   LA RUEDA se agrupa en GESTOS (eventos separados por menos de 220 ms, o un
   impulso nuevo) y un gesto hace una sola cosa. Sin eso, la inercia de un
   trackpad atravesaba tres diapositivas de un golpe.
   ============================================================ */

const CONSULTA = '(min-width: 992px)'
const TRANSICIONES = ['profundidad', 'deslizar', 'barrido', 'cubo', 'cortina', 'iris']
const DURACION = 760 // la misma de --diapo-duracion
const PAUSA_GESTO = 220
const UMBRAL_DEDO = 60
// La cabecera mide fracciones de píxel con algunos niveles de zoom.
const TOLERANCIA = 4

const suavizar = t => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

/* La inercia de un trackpad solo decrece; una rueda que sigue girando repite
   el mismo salto. Sin distinguirlas, quien gira sin parar se quedaba clavado. */
export const esImpulsoNuevo = (delta, anterior, desdeElCambio) =>
  desdeElCambio > DURACION + 120 && Math.abs(delta) >= 60 && Math.abs(delta) >= Math.abs(anterior)

/* Solo se acopla yendo hacia el escenario y con la portada ya vista: una más
   alta que la ventana se recorre entera antes. */
export const vaAlEscenario = (sentido, desfase, alto) =>
  Math.abs(desfase) <= alto + TOLERANCIA && Math.sign(sentido) === Math.sign(desfase)

export function initEscenario() {
  const raiz = document.querySelector('.escenario')
  if (!raiz) return
  const medio = matchMedia(CONSULTA)
  let apagar = null
  const aplicar = seccion => {
    apagar?.()
    apagar = medio.matches ? encender(raiz, seccion) : null
  }
  aplicar(anclaActual())
  // Al girar la tableta se sigue en la sección que se leía, que es la marcada en
  // el menú (navegacion.js): el ancla puede ser de otra por la que se entró.
  medio.addEventListener('change', () => aplicar(document.querySelector('[data-seccion][aria-current]')?.dataset.seccion))
}

function anclaActual() {
  try {
    return decodeURIComponent(location.hash.slice(1))
  } catch {
    return ''
  }
}

function construirRegla(raiz, nombres, textoIr, ir) {
  const nodo = raiz.querySelector('template[data-regla]').content.firstElementChild.cloneNode(true)
  const lista = nodo.querySelector('ol')
  const marcas = nombres.map((nombre, i) => {
    const li = document.createElement('li')
    const b = document.createElement('button')
    b.type = 'button'
    b.className = 'regla-marca'
    b.setAttribute('aria-label', `${textoIr} ${nombre}`)
    b.title = nombre
    b.addEventListener('click', () => ir(i))
    li.append(b)
    lista.append(li)
    return b
  })
  const [antes, despues] = nodo.querySelectorAll('[data-paso]')
  raiz.append(nodo)
  return { nodo, marcas, antes, despues, nombre: nodo.querySelector('.regla-nombre'), mas: nodo.querySelector('.regla-mas') }
}

function encender(raiz, seccion) {
  const diapos = [...raiz.querySelectorAll(':scope > .seccion')]
  if (diapos.length < 2) return null

  const body = document.body
  const cabecera = document.querySelector('.cabecera')
  const quieto = matchMedia('(prefers-reduced-motion: reduce)')
  const ctl = new AbortController()
  const { signal } = ctl
  const nombres = diapos.map(d => d.dataset.diapo || d.id)

  const altoCabecera = () => cabecera?.offsetHeight ?? 0
  /** Cuánto le falta al escenario para acoplarse: + está abajo, − ya pasó. */
  const desfase = () => raiz.getBoundingClientRect().top - altoCabecera()
  const acoplado = () => Math.abs(desfase()) <= TOLERANCIA

  /* ----- Recorrido de la página con la curva de las diapositivas ----- */
  let recorrido = 0
  const parar = () => {
    cancelAnimationFrame(recorrido)
    recorrido = 0
  }
  const recorrer = (y, suave = true) => {
    parar()
    const desde = scrollY
    const tope = document.documentElement.scrollHeight - innerHeight
    const distancia = Math.max(0, Math.min(tope, y)) - desde
    const mover = top => scrollTo({ top, behavior: 'instant' })
    if (!suave || quieto.matches) return mover(desde + distancia)
    const duracion = Math.min(DURACION, 340 + Math.abs(distancia) * 0.8)
    let inicio = null
    const paso = ahora => {
      inicio ??= ahora
      const t = Math.min(1, (ahora - inicio) / duracion)
      mover(desde + distancia * suavizar(t))
      recorrido = t < 1 ? requestAnimationFrame(paso) : 0
    }
    recorrido = requestAnimationFrame(paso)
  }
  const acoplar = (suave = true) => recorrer(scrollY + desfase(), suave)

  const indiceDe = id => {
    const el = id ? document.getElementById(id) : null
    return el ? diapos.findIndex(d => d === el || d.contains(el)) : -1
  }

  const inicial = indiceDe(seccion)
  let activa = Math.max(0, inicial)
  let transicion = null

  // Lo último de cada diapositiva es el hueco de la regla: si solo queda por
  // bajar lo que está sobre ella, el contenido ya se ve entero.
  const puedeDesplazar = sentido => {
    const d = diapos[activa]
    if (sentido < 0) return d.scrollTop > 2
    const holgura = parseFloat(getComputedStyle(d).paddingBottom) - (raiz.clientHeight - regla.nodo.offsetTop) - TOLERANCIA
    return d.scrollTop + d.clientHeight < d.scrollHeight - Math.max(2, holgura)
  }

  const regla = construirRegla(raiz, nombres, raiz.dataset.ir || 'Ir a', i => ir(i))
  regla.antes.addEventListener('click', () => ir(activa - 1))
  regla.despues.addEventListener('click', () => ir(activa + 1))

  const pintar = () => {
    const hayMas = puedeDesplazar(1)
    diapos[activa].classList.toggle('con-mas', hayMas)
    regla.mas.classList.toggle('visible', hayMas)
    if (regla.nombre.textContent !== nombres[activa]) regla.nombre.textContent = nombres[activa]
    regla.marcas.forEach((m, i) => (i === activa ? m.setAttribute('aria-current', 'step') : m.removeAttribute('aria-current')))
    regla.antes.disabled = activa === 0
    regla.despues.disabled = activa === diapos.length - 1
  }

  const terminar = () => {
    if (!transicion) return
    clearTimeout(transicion.temporizador)
    transicion.desde.classList.remove('saliendo')
    transicion.hacia.classList.remove('entrando')
    delete body.dataset.trans
    transicion = null
  }

  /** `historial`: 'pushState', 'replaceState' o null (viene del propio historial). */
  function ir(destino, historial = 'pushState', alFinal = false) {
    destino = Math.max(0, Math.min(diapos.length - 1, destino))
    if (!acoplado()) acoplar()
    // También si ya era la activa: desde la portada, su enlace solo acopla.
    const id = diapos[destino].id
    if (historial && location.hash !== `#${id}`) history[historial](history.state, '', `${location.pathname}${location.search}#${id}`)
    if (destino === activa) return
    terminar()
    const desde = diapos[activa]
    const hacia = diapos[destino]
    const dir = destino > activa ? 1 : -1
    activa = destino

    hacia.scrollTop = alFinal ? hacia.scrollHeight : 0
    hacia.classList.add('activa')
    desde.classList.remove('activa', 'con-mas')
    diapos.forEach((d, i) => (d.inert = i !== activa))
    pintar()
    // El foco va a la diapositiva: ↑ ↓ desplazan SU contenido y el lector de
    // pantalla anuncia el cambio.
    hacia.focus({ preventScroll: true })
    dispatchEvent(new CustomEvent('escenario:cambio', { detail: hacia.id }))

    if (quieto.matches) return
    body.dataset.trans = TRANSICIONES[destino % TRANSICIONES.length]
    body.dataset.dir = dir > 0 ? 'adelante' : 'atras'
    body.style.setProperty('--dir', String(dir))
    desde.classList.add('saliendo')
    hacia.classList.add('entrando')
    // Con la pestaña oculta `animationend` puede no llegar.
    transicion = { desde, hacia, temporizador: setTimeout(terminar, DURACION + 150) }
  }

  /* ----- Encender ----- */
  body.dataset.escenario = ''
  diapos.forEach((d, i) => {
    d.tabIndex = -1
    d.inert = i !== activa
  })
  diapos[activa].classList.add('activa')
  // Acoplado, sigue acoplado aunque cambie el alto de lo de arriba: la letra que
  // llega tarde, la ventana que cambia de tamaño, la tableta que gira.
  let pegado = inicial >= 0
  const conPie = () => regla.nodo.classList.toggle('fuera', raiz.getBoundingClientRect().bottom < innerHeight - 24)
  addEventListener('scroll', () => {
    if (!recorrido) pegado = acoplado()
    conPie()
  }, { passive: true, signal })
  const plomada = new ResizeObserver(() => pegado && !recorrido && acoplar(false))
  plomada.observe(raiz.parentElement)

  if (inicial >= 0) {
    acoplar(false)
    // El navegador salta por su cuenta al ancla cuando termina de cargar: se
    // vuelve a alinear, salvo que el visitante ya se esté moviendo.
    let tomado = false
    for (const t of ['wheel', 'pointerdown', 'touchstart', 'keydown'])
      addEventListener(t, () => (tomado = true), { once: true, passive: true, capture: true, signal })
    const realinear = () => tomado || signal.aborted || acoplar(false)
    document.fonts?.ready.then(realinear)
    addEventListener('load', () => requestAnimationFrame(realinear), { once: true, signal })
  }
  pintar()
  dispatchEvent(new CustomEvent('escenario:cambio', { detail: diapos[activa].id }))

  /* ----- Oyentes ----- */
  const enCampo = el => el?.closest?.('input, textarea, select, [contenteditable], dialog')

  const desplazableEnX = (el, sentido) => {
    for (let n = el; n && n !== raiz && !diapos.includes(n); n = n.parentElement) {
      if (n.scrollWidth <= n.clientWidth + 1) continue
      const ox = getComputedStyle(n).overflowX
      if (ox !== 'auto' && ox !== 'scroll') continue
      if (sentido > 0 ? n.scrollLeft + n.clientWidth < n.scrollWidth - 1 : n.scrollLeft > 1) return true
    }
    return false
  }

  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href*="#"]')
    if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return
    if (a.origin !== location.origin || a.pathname !== location.pathname || a.target === '_blank') return
    const id = decodeURIComponent(a.hash.slice(1))
    const i = indiceDe(id)
    if (i < 0) return
    e.preventDefault()
    ir(i)
    const el = document.getElementById(id)
    if (el !== diapos[i]) setTimeout(() => el.scrollIntoView({ block: 'start' }), DURACION)
  }, { signal })

  // Atrás, Adelante o un ancla escrita a mano. Se espera un cuadro: el salto
  // propio del navegador al ancla ocurre después de este evento.
  const seguirDireccion = () => {
    const i = indiceDe(anclaActual())
    requestAnimationFrame(() => {
      if (i >= 0) ir(i, null)
      else if (activa !== 0 && acoplado()) ir(0, null)
    })
  }
  addEventListener('popstate', seguirDireccion, { signal })
  addEventListener('hashchange', seguirDireccion, { signal })

  const gesto = { ultimo: 0, hecho: false, cambio: false, alCambiar: 0, delta: 0 }
  const usarGesto = ahora => {
    gesto.hecho = gesto.cambio = true
    gesto.alCambiar = ahora
  }

  addEventListener('wheel', e => {
    if (e.ctrlKey || e.defaultPrevented || enCampo(e.target)) return // ctrl + rueda es zoom
    if (e.target.closest?.('[data-rueda-propia]')) return
    const ahora = performance.now()
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY)
    // Firefox puede contar la rueda en líneas y no en píxeles.
    const delta = (horizontal ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 33 : 1)
    if (
      ahora - gesto.ultimo > PAUSA_GESTO ||
      (gesto.cambio && !recorrido && esImpulsoNuevo(delta, gesto.delta, ahora - gesto.alCambiar))
    )
      gesto.hecho = gesto.cambio = false
    gesto.ultimo = ahora
    gesto.delta = delta
    // Lo que queda de un gesto que ya movió algo no se usa.
    if (recorrido || gesto.cambio) return e.preventDefault()

    if (Math.abs(delta) < 4) return
    if (horizontal && (!raiz.contains(e.target) || !acoplado())) return
    if (horizontal && desplazableEnX(e.target, delta)) {
      gesto.hecho = true
      return
    }
    if (!horizontal && !acoplado()) {
      if (!vaAlEscenario(delta, desfase(), raiz.offsetHeight)) return
      e.preventDefault()
      usarGesto(ahora)
      acoplar()
      return
    }
    if (!horizontal && puedeDesplazar(delta)) {
      gesto.hecho = true
      return
    }
    // En la primera y la última la rueda sigue hacia la portada o el pie, pero
    // solo con un gesto nuevo.
    const enElBorde = (delta < 0 && activa === 0) || (delta > 0 && activa === diapos.length - 1)
    e.preventDefault()
    if (gesto.hecho || transicion) return
    usarGesto(ahora)
    if (enElBorde) {
      if (!horizontal) recorrer(scrollY + Math.sign(delta) * raiz.offsetHeight)
      return
    }
    ir(activa + Math.sign(delta), 'replaceState', delta < 0 && !horizontal)
  }, { passive: false, signal })

  // Quien arrastra la barra, toca la pantalla o usa el teclado toma el control.
  for (const t of ['pointerdown', 'touchstart', 'keydown'])
    addEventListener(t, parar, { passive: true, capture: true, signal })

  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || enCampo(e.target)) return
    if (document.querySelector('dialog[open]') || !acoplado()) return
    const enBoton = e.target.closest?.('button, a, summary')
    const ultima = diapos.length - 1
    let paso = 0
    if (e.key === 'ArrowRight') paso = desplazableEnX(e.target, 1) ? 0 : 1
    else if (e.key === 'ArrowLeft') paso = desplazableEnX(e.target, -1) ? 0 : -1
    else if (e.key === 'PageDown') paso = puedeDesplazar(1) || activa === ultima ? 0 : 1
    else if (e.key === 'PageUp') paso = puedeDesplazar(-1) || activa === 0 ? 0 : -1
    else if (e.key === ' ' && !enBoton) {
      const s = e.shiftKey ? -1 : 1
      paso = puedeDesplazar(s) || (s > 0 ? activa === ultima : activa === 0) ? 0 : s
    }
    if (!paso) return
    e.preventDefault()
    if (!transicion) ir(activa + paso, 'replaceState')
  }, { signal })

  let toque = null
  for (const d of diapos) {
    d.addEventListener('touchstart', e => {
      const t = e.touches[0]
      const libre = e.touches.length === 1 && !enCampo(e.target) && !e.target.closest('[data-rueda-propia]')
      toque = libre ? { x: t.clientX, y: t.clientY } : null
    }, { passive: true, signal })
    d.addEventListener('touchend', e => {
      if (!toque) return
      const t = e.changedTouches[0]
      const dx = t.clientX - toque.x
      const dy = t.clientY - toque.y
      toque = null
      if (desplazableEnX(e.target, -dx)) return
      if (Math.abs(dx) > UMBRAL_DEDO && Math.abs(dx) > Math.abs(dy) * 1.5) ir(activa + (dx < 0 ? 1 : -1), 'replaceState')
    }, { passive: true, signal })
    d.addEventListener('scroll', pintar, { passive: true, signal })
    d.addEventListener('animationend', e => {
      if (transicion && e.target === transicion.hacia) terminar()
    }, { signal })
  }
  // Un contenido que cambia de alto (un filtro, una ficha que se abre) cambia
  // también si queda algo por bajar.
  const vigia = new ResizeObserver(pintar)
  diapos.forEach(d => vigia.observe(d.firstElementChild))
  addEventListener('resize', pintar, { passive: true, signal })
  // Donde no exista `overflow: clip`, un salto del navegador podría correr el
  // escenario: se devuelve a su sitio.
  raiz.addEventListener('scroll', () => raiz.scrollTo({ left: 0, top: 0, behavior: 'instant' }), { signal })

  return () => {
    const estabaAcoplado = acoplado()
    parar()
    terminar()
    ctl.abort()
    vigia.disconnect()
    plomada.disconnect()
    regla.nodo.remove()
    for (const d of diapos) {
      d.classList.remove('activa', 'entrando', 'saliendo', 'con-mas')
      d.removeAttribute('tabindex')
      d.inert = false
    }
    delete body.dataset.escenario
    delete body.dataset.dir
    if (estabaAcoplado) diapos[activa].scrollIntoView({ block: 'start', behavior: 'instant' })
  }
}
