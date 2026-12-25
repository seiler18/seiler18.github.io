/* ============================================================
   CONFIGURADOR — pasos, maqueta en vivo y envío del briefing

   El HTML ya trae todo: aquí solo se muestra, se oculta y se escribe texto.
   ============================================================ */

import { BUZON, EJEMPLO, PALETAS, PASOS, SECCIONES, TIENE, TIPOGRAFIAS, textos } from '../data/configurador.js'
import { avisar, enviarCorreo } from '../nucleo/correo.js'
import { h } from '../nucleo/dom.js'
import { componerBriefing, monograma, slug } from './briefing.js'

const PORTADA = ['nombre', 'nombre_corto', 'lema', 'actividad', 'publico']

export function initConfigurador() {
  const banco = document.querySelector('[data-configurador]')
  const form = banco.querySelector('form')
  const pasos = [...form.querySelectorAll('.conf-paso')]
  const marcas = [...form.querySelectorAll('[data-ir-paso]')]
  const aviso = form.querySelector('.aviso')
  const boton = clave => form.querySelector(`[data-${clave}]`)
  const [atras, siguiente, enviar, descargar] = ['atras', 'siguiente', 'enviar', 'descargar'].map(boton)

  const navegador = banco.querySelector('[data-navegador]')
  const mq = navegador.querySelector('[data-maqueta]')
  const rollo = mq.querySelector('.mq-rollo')
  const uno = sel => mq.querySelector(sel)

  const quieto = matchMedia('(prefers-reduced-motion: reduce)')
  const estrecho = matchMedia('(max-width: 991.98px)')
  // Al minificar, «640ms» llega como «.64s».
  const ms = nombre => {
    const v = getComputedStyle(banco).getPropertyValue(nombre).trim()
    return parseFloat(v) * (v.endsWith('ms') ? 1 : 1000) || 0
  }
  const animar = (nodo, cuadros, duracion = '--medio') =>
    quieto.matches ? null : nodo.animate(cuadros, { duration: ms(duracion), easing: 'cubic-bezier(0.22, 0.7, 0.24, 1)' })

  /* ----------------------- ESTADO ----------------------- */

  function leer() {
    const estado = { secciones: [], tiene: [] }
    for (const c of form.querySelectorAll('[data-clave]')) if (c.type !== 'radio' || c.checked) estado[c.dataset.clave] = c.value
    for (const c of form.querySelectorAll('[data-grupo]')) if (c.checked) estado[c.dataset.grupo].push(c.dataset.id)
    return estado
  }

  /* ----------------------- MAQUETA ----------------------- */

  const texto = (sel, valor) => mq.querySelectorAll(sel).forEach(n => n.textContent !== valor && (n.textContent = valor))
  let antes = null

  function pintar() {
    const e = leer()
    const nombre = e.nombre.trim() || EJEMPLO.nombre
    const p = PALETAS.find(x => x.id === e.paleta)
    const t = TIPOGRAFIAS.find(x => x.id === e.tipografia)

    for (const [k, v] of Object.entries(p.c)) mq.style.setProperty(`--p-${k}`, v)
    mq.style.setProperty('--mq-titulos', `'${t.titulos}'`)
    mq.style.setProperty('--mq-texto', `'${t.texto}'`)
    mq.style.setProperty('--mq-peso', t.peso)

    texto('[data-nombre]', nombre)
    texto('[data-corto]', e.nombre_corto.trim() || nombre)
    texto('[data-mono]', monograma(nombre))
    texto('[data-bajada]', e.actividad.trim() || EJEMPLO.bajada)
    const publico = e.publico.trim().split(/[.,\n]/)[0]
    texto('[data-sobre]', publico ? `Para ${publico.length > 44 ? `${publico.slice(0, 43).trimEnd()}…` : publico}` : EJEMPLO.eyebrow)
    const lema = e.lema.trim()
    uno('[data-lema]').hidden = !lema
    texto('[data-lema]', `«${lema}»`)
    const correo = e.correo_sitio.trim()
    uno('[data-pie-correo]').hidden = !correo
    texto('[data-pie-correo]', correo)
    uno('[data-whatsapp-mq]').hidden = !e.whatsapp_sitio.trim()
    rollo.setAttribute('aria-label', `Maqueta del sitio de ${nombre}`)
    navegador.querySelector('[data-direccion]').textContent = `${slug(e.nombre) || EJEMPLO.dominio}.cl`
    form.querySelectorAll('[data-muestra]').forEach(n => (n.textContent = e.nombre_corto.trim() || nombre))

    const apretada = e.secciones.length > Number(banco.dataset.tope) && e.armazon === 'topbar'
    form.querySelectorAll('[data-apretada]').forEach(n => (n.hidden = !apretada))

    mq.dataset.armazon = e.armazon
    if (antes) {
      if (antes.armazon !== e.armazon) {
        const eje = e.armazon === 'sidebar' && !mq.closest('[data-vista="celular"]') ? 'X' : 'Y'
        animar(uno('.mq-barra'), [{ opacity: 0, transform: `translate${eje}(-60%)` }, { opacity: 1, transform: 'none' }], '--lento')
        animar(rollo, [{ opacity: 0.2 }, { opacity: 1 }], '--lento')
      }
      if (antes.tipografia !== e.tipografia) animar(rollo, [{ opacity: 0.15 }, { opacity: 1 }], '--lento')
    }
    for (const s of SECCIONES) if (s.id !== 'inicio') seccion(s.id, e.secciones.includes(s.id), Boolean(antes))
    antes = e
  }

  // Lo último que cambió: al abrir el diálogo, la maqueta va hasta ahí.
  let foco = null
  const irA = nodo => {
    foco = nodo
    rollo.scrollTo({ top: nodo.classList.contains('mq-portada') ? 0 : Math.max(0, nodo.offsetTop - 4), behavior: quieto.matches ? 'auto' : 'smooth' })
  }

  /* Entra o sale una sección; las de abajo se corren con `transform` para que
     no salten cuando cambia el alto. */
  function seccion(id, va, movida) {
    const nodo = uno(`[data-mq="${id}"]`)
    const estaba = !nodo.hidden && !nodo.dataset.saliendo
    if (va === estaba) return
    uno(`[data-enlace="${id}"]`).hidden = !va
    nodo.getAnimations().forEach(a => a.cancel())
    delete nodo.dataset.saliendo
    if (va) {
      nodo.hidden = false
      if (!movida) return
      irA(nodo)
      animar(nodo, [{ opacity: 0, transform: 'translateY(32px) scale(0.96)' }, { opacity: 1, transform: 'none' }], '--lento')
      return
    }
    const quitar = () => {
      const siguientes = []
      for (let n = nodo.nextElementSibling; n; n = n.nextElementSibling) if (!n.hidden) siguientes.push(n)
      const alto = nodo.offsetHeight
      nodo.hidden = true
      delete nodo.dataset.saliendo
      for (const n of siguientes) animar(n, [{ transform: `translateY(${alto}px)` }, { transform: 'none' }])
    }
    if (!movida || quieto.matches || !nodo.offsetHeight) return quitar()
    irA(nodo)
    nodo.dataset.saliendo = '1'
    const salida = nodo.animate(
      [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(14%) scale(0.96)' }],
      { duration: ms('--lento'), fill: 'forwards' },
    )
    salida.finished.then(() => {
      quitar()
      salida.cancel()
    }, () => {})
  }

  // El enlace de la barra sigue a la sección que se está mirando.
  rollo.addEventListener('scroll', () => {
    const linea = rollo.scrollTop + rollo.clientHeight * 0.35
    const final = rollo.scrollTop + rollo.clientHeight >= rollo.scrollHeight - 2
    const vistas = [...rollo.querySelectorAll('[data-mq]:not([hidden])')]
    const actual = final ? vistas.at(-1) : vistas.filter(n => n.offsetTop <= linea).at(-1)
    mq.querySelectorAll('[data-enlace]').forEach(n => n.classList.toggle('activo', n.dataset.enlace === actual?.dataset.mq))
  }, { passive: true })

  /* ----------------------- VISTA ----------------------- */

  const vistas = [...navegador.querySelectorAll('[data-ver]')]
  function ver(cual) {
    if (navegador.dataset.vista === cual) return
    navegador.dataset.vista = cual
    vistas.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ver === cual)))
    animar(mq, [{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'none' }], '--lento')
  }
  vistas.forEach(b => b.addEventListener('click', () => ver(b.dataset.ver)))

  /* En el celular la maqueta no cabe al lado: la misma se muda al diálogo. */
  const abrir = banco.querySelector('[data-abrir-maqueta]')
  const dialogo = banco.querySelector('dialog')
  const hueco = banco.querySelector('[data-hueco]')
  abrir.addEventListener('click', () => {
    dialogo.querySelector('.dialogo-cuerpo').append(navegador)
    dialogo.showModal()
    if (foco && !foco.hidden) irA(foco)
  })
  dialogo.querySelector('[data-cerrar]').addEventListener('click', () => dialogo.close())
  dialogo.addEventListener('close', () => hueco.append(navegador))
  const acomodar = () => {
    if (!estrecho.matches && dialogo.open) dialogo.close()
    ver(estrecho.matches ? 'celular' : 'escritorio')
  }
  estrecho.addEventListener('change', acomodar)
  abrir.hidden = false
  // Flota sobre el formulario: cede cuando «Atrás» y «Siguiente» llegan abajo.
  new IntersectionObserver(([e]) => abrir.classList.toggle('cede', e.isIntersecting), { rootMargin: '-65% 0px 0px' })
    .observe(form.querySelector('.conf-acciones'))

  /* ----------------------- PASOS ----------------------- */

  let paso = 0
  const ultimo = pasos.length - 1

  function mostrar(i, enfocar = true) {
    const sentido = Math.sign(i - paso)
    paso = i
    pasos.forEach((s, n) => (s.hidden = n !== i))
    marcas.forEach((m, n) => {
      if (n === i) m.setAttribute('aria-current', 'step')
      else m.removeAttribute('aria-current')
      m.toggleAttribute('data-hecho', n < i)
    })
    form.style.setProperty('--avance-pasos', i / ultimo)
    form.querySelector('[data-cuenta]').textContent = `Paso ${i + 1} de ${PASOS.length}`
    atras.hidden = i === 0
    siguiente.hidden = i === ultimo
    enviar.hidden = descargar.hidden = i !== ultimo
    avisar(aviso, '')
    if (!enfocar) return
    if (i === 2) irA(uno('.mq-portada'))
    form.querySelector('[data-anuncio]').textContent = `Paso ${i + 1} de ${PASOS.length}: ${PASOS[i]}`
    animar(pasos[i], [{ opacity: 0, transform: `translateX(${sentido * 24}px)` }, { opacity: 1, transform: 'none' }])
    const titulo = pasos[i].querySelector('h2')
    titulo.focus({ preventScroll: true })
    if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ block: 'start', behavior: quieto.matches ? 'auto' : 'smooth' })
  }

  function marcarError(campo, mensaje) {
    const caja = campo.closest('.campo')
    const id = `${campo.id}-error`
    let nota = caja.querySelector('.conf-error')
    // La descripción lleva la ayuda del campo, si la tiene, y el error mientras dure.
    const ayudas = (campo.getAttribute('aria-describedby') || '').split(' ').filter(x => x && x !== id)
    if (mensaje) {
      if (!nota) caja.append((nota = h('p', { class: 'conf-error', id })))
      nota.textContent = mensaje
      campo.setAttribute('aria-invalid', 'true')
      ayudas.push(id)
    } else {
      nota?.remove()
      campo.removeAttribute('aria-invalid')
    }
    if (ayudas.length) campo.setAttribute('aria-describedby', ayudas.join(' '))
    else campo.removeAttribute('aria-describedby')
  }

  function falla(campo) {
    const valor = campo.value.trim()
    if (campo.required && !valor) return campo.dataset.falta
    if (campo.type === 'email' && valor && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) return 'Revise su correo.'
    return ''
  }

  /** Marca lo que falta en un paso y devuelve el primer campo con problema. */
  function revisar(i) {
    let primero = null
    for (const campo of pasos[i].querySelectorAll('.campo :is(input, textarea)')) {
      const mensaje = falla(campo)
      marcarError(campo, mensaje)
      if (mensaje) primero ||= campo
    }
    return primero
  }

  /* Hacia atrás se va siempre; hacia delante, solo con lo obligatorio puesto. */
  function ir(destino) {
    for (let i = paso; i < destino; i++) {
      const campo = revisar(i)
      if (campo) {
        if (i !== paso) mostrar(i)
        campo.focus()
        return
      }
    }
    mostrar(destino)
  }

  atras.addEventListener('click', () => mostrar(paso - 1))
  siguiente.addEventListener('click', () => ir(paso + 1))
  marcas.forEach(m => m.addEventListener('click', () => ir(Number(m.dataset.irPaso))))

  /* ----------------------- CAMBIOS ----------------------- */

  let enviando = false

  function reponer() {
    enviar.disabled = false
    enviar.querySelector('span').textContent = 'Enviar el briefing'
  }

  form.addEventListener('input', e => {
    const c = e.target
    if (c.dataset.grupo === 'tiene' && c.checked) {
      // «Nada de lo anterior» y el resto se excluyen.
      for (const otro of form.querySelectorAll('[data-grupo="tiene"]'))
        if (otro !== c && (c.dataset.id === TIENE.at(-1).id || otro.dataset.id === TIENE.at(-1).id)) otro.checked = false
    }
    if (c.getAttribute('aria-invalid') && !falla(c)) marcarError(c, '')
    // Con el envío en curso el botón sigue apagado: si no, sale dos veces.
    if (enviar.disabled && !enviando) reponer()
    pintar()
    // Lo que se escribe de la portada se tiene que ver escribiéndose.
    if (PORTADA.includes(c.dataset.clave)) irA(uno('.mq-portada'))
  })

  form.querySelectorAll('[data-usar-columna]').forEach(b =>
    b.addEventListener('click', () => {
      const radio = form.querySelector('[name="armazon"][value="sidebar"]')
      radio.checked = true
      pintar()
      // El botón desaparece con el aviso: el foco no puede quedar en el aire.
      ;(paso === 2 ? radio : pasos[paso].querySelector('h2')).focus()
    }),
  )

  /* ----------------------- ENVÍO ----------------------- */

  const hecho = e => textos.hecho.replace('{correo}', () => e.contacto_correo.trim())

  form.addEventListener('submit', async evento => {
    evento.preventDefault()
    if (enviando) return
    if (paso < ultimo) return ir(paso + 1)
    const e = leer()
    // La trampa llena es un robot: se finge el éxito y no se envía nada.
    if (form.elements._honey.value) return avisar(aviso, hecho(e), 'ok')
    for (let i = 0; i <= ultimo; i++) {
      const campo = revisar(i)
      if (!campo) continue
      if (i !== paso) mostrar(i)
      campo.focus()
      return
    }

    enviando = enviar.disabled = true
    avisar(aviso, textos.enviando)
    try {
      const { ok, mensaje } = await enviarCorreo(BUZON, {
        _subject: `Briefing web — ${e.nombre.trim()}`,
        _replyto: e.contacto_correo.trim(),
        _honey: '',
        Empresa: e.nombre.trim(),
        Contacto: `${e.contacto_nombre.trim()} · ${e.contacto_correo.trim()} · ${e.contacto_tel.trim() || 'sin teléfono'}`,
        Plazo: e.plazo || 'sin fecha',
        Briefing: componerBriefing(e),
      })
      if (ok) {
        responder(hecho(e), 'ok')
        enviar.querySelector('span').textContent = 'Enviado'
        return
      }
      responder(/activa/i.test(mensaje) ? textos.pendiente : textos.fallo, 'malo')
    } catch (error) {
      console.warn('No se pudo enviar el briefing:', error)
      responder(textos.fallo, 'malo')
    } finally {
      enviando = false
    }
    enviar.disabled = false
  })

  // La respuesta aparece bajo los botones: hay que dejarla a la vista.
  function responder(mensaje, tipo) {
    avisar(aviso, mensaje, tipo)
    aviso.scrollIntoView({ block: 'nearest', behavior: quieto.matches ? 'auto' : 'smooth' })
  }

  descargar.addEventListener('click', () => {
    const e = leer()
    const url = URL.createObjectURL(new Blob([componerBriefing(e)], { type: 'text/markdown;charset=utf-8' }))
    h('a', { href: url, download: `briefing-${slug(e.nombre) || 'briefing'}.md` }).click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    avisar(aviso, textos.descargado, 'ok')
  })

  /* ----------------------- ARRANQUE ----------------------- */

  form.noValidate = true
  banco.dataset.pasos = ''
  mostrar(0, false)
  acomodar()
  pintar()
  // El navegador repone los campos al volver atrás, sin avisar.
  addEventListener('pageshow', pintar)
}
