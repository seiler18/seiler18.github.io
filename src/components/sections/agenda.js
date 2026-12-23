import { seccion } from '../seccion.js'
import { agenda } from '../../data/agenda.js'
import { contacto, enlaceWhatsapp } from '../../data/contacto.js'
import { enviarCorreo } from '../../lib/correo.js'

/* ============================================================
   AGENDA — motivo, día, hora y datos en un solo formulario

   Las opciones son radios nativos con aspecto de ficha: el teclado, el
   lector de pantalla y `required` funcionan sin código propio.

   Los días se calculan en initAgenda() y no al renderizar, porque dependen
   de la fecha: el render es una función pura que también corre en Node.
   ============================================================ */

const opcion = (nombre, valor, contenido, marcada = false) => `
  <label class="agenda-opcion">
    <input type="radio" name="${nombre}" value="${valor}" required${marcada ? ' checked' : ''}>
    <span>${contenido}</span>
  </label>
`

const puntosDe = motivo => motivo.puntos.map(p => `<li>${p}</li>`).join('')

export function renderAgenda() {
  const motivos = agenda.motivos
    .map((m, i) => opcion('motivo', m.id, `<i class="${m.icon}" aria-hidden="true"></i>${m.label}`, i === 0))
    .join('')

  const contenido = `
    <div class="contacto-columnas" data-anim-secuencia>
      <form class="contacto-form" id="formAgenda" novalidate data-anim="subir">
        <fieldset class="agenda-paso">
          <legend>Motivo</legend>
          <div class="agenda-opciones" data-tipo="motivo">${motivos}</div>
        </fieldset>
        <fieldset class="agenda-paso">
          <legend>Día</legend>
          <div class="agenda-mes-barra">
            <button type="button" class="agenda-mes-paso" data-mes="-1" aria-label="Mes anterior">
              <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
            </button>
            <strong id="agendaMes" aria-live="polite"></strong>
            <button type="button" class="agenda-mes-paso" data-mes="1" aria-label="Mes siguiente">
              <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
            </button>
          </div>
          <div class="agenda-semana" aria-hidden="true">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<span>${d}</span>`).join('')}</div>
          <div id="agendaDias"></div>
        </fieldset>
        <fieldset class="agenda-paso">
          <legend>Hora de Chile</legend>
          <div class="agenda-opciones" data-tipo="hora">${agenda.horas.map(h => opcion('hora', h, h)).join('')}</div>
        </fieldset>

        <div class="contacto-grid">
          <div class="campo">
            <label for="ag-nombre">Nombre</label>
            <input type="text" id="ag-nombre" name="nombre" required maxlength="80" autocomplete="name">
          </div>
          <div class="campo">
            <label for="ag-correo">Correo</label>
            <input type="email" id="ag-correo" name="correo" required maxlength="120" autocomplete="email">
          </div>
        </div>

        <input type="text" name="_honey" class="campo-trampa" tabindex="-1"
               autocomplete="off" aria-hidden="true">

        <div class="contacto-acciones">
          <button type="submit" class="btn primario" id="btnAgendaCorreo">
            <i class="fa-solid fa-calendar-check" aria-hidden="true"></i> Pedir esta hora
          </button>
          ${
            enlaceWhatsapp
              ? `<button type="button" class="btn fantasma" id="btnAgendaWhatsapp">
                   <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Pedir por WhatsApp
                 </button>`
              : ''
          }
        </div>
        <p class="contacto-aviso" id="avisoAgenda" role="status" aria-live="polite"></p>
      </form>

      <aside class="contacto-datos agenda-puntos" data-anim="lateral">
        <h3>${agenda.tituloPuntos}</h3>
        <ol id="agendaPuntos" aria-live="polite">${puntosDe(agenda.motivos[0])}</ol>
      </aside>
    </div>
  `

  return seccion({
    id: 'agenda',
    eyebrow: agenda.eyebrow,
    titulo: agenda.titulo,
    subtitulo: agenda.subtitulo,
    contenido,
  })
}

const aISO = fecha => fecha.toISOString().slice(0, 10)

/** La fecha de hoy EN CHILE (AAAA-MM-DD), esté donde esté el visitante. */
export const hoyChile = (ahora = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago' }).format(ahora)

/**
 * Los meses que se ofrecen, cada uno con todos sus días y cuáles se pueden
 * pedir: hábiles, desde mañana y hasta `diasAnticipacion`.
 * Se calcula en UTC a mediodía para que el cambio de hora no corra un día.
 * @param {string} hoy  AAAA-MM-DD
 */
export function mesesDisponibles(hoy) {
  const [a, m, d] = hoy.split('-').map(Number)
  const ultimo = aISO(new Date(Date.UTC(a, m - 1, d + agenda.diasAnticipacion, 12)))
  const texto = (fecha, opciones) => new Intl.DateTimeFormat('es-CL', { timeZone: 'UTC', ...opciones }).format(fecha)
  const meses = []
  for (let n = 0; aISO(new Date(Date.UTC(a, m - 1 + n, 1, 12))) <= ultimo; n++) {
    const primero = new Date(Date.UTC(a, m - 1 + n, 1, 12))
    const total = new Date(Date.UTC(a, m + n, 0, 12)).getUTCDate()
    const dias = Array.from({ length: total }, (_, i) => {
      const fecha = new Date(Date.UTC(a, m - 1 + n, i + 1, 12))
      const iso = aISO(fecha)
      return {
        numero: i + 1,
        largo: texto(fecha, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
        libre:
          iso > hoy &&
          iso <= ultimo &&
          agenda.diasSemana.includes(fecha.getUTCDay()) &&
          !agenda.feriados.includes(iso) &&
          !agenda.feriados.includes(iso.slice(5)),
      }
    })
    if (!dias.some(x => x.libre)) continue
    meses.push({
      nombre: texto(primero, { month: 'long', year: 'numeric' }),
      huecos: (primero.getUTCDay() + 6) % 7, // celdas vacías antes del 1, con lunes primero
      dias,
    })
  }
  return meses
}

/* Todos los meses están en el DOM y se muestra uno: así el día elegido y la
   validación del navegador siguen valiendo al mirar otro mes. */
function initCalendario(form) {
  const caja = document.getElementById('agendaDias')
  const titulo = document.getElementById('agendaMes')
  const pasos = [...form.querySelectorAll('.agenda-mes-paso')]
  let hoy, meses, visible

  function mostrarMes(i) {
    visible = i
    titulo.textContent = meses[i].nombre
    ;[...caja.children].forEach((mes, n) => (mes.hidden = n !== i))
    pasos[0].disabled = i === 0
    pasos[1].disabled = i === meses.length - 1
  }

  function pintar() {
    const elegido = form.elements.dia?.value
    hoy = hoyChile()
    meses = mesesDisponibles(hoy)
    caja.innerHTML = meses
      .map(
        mes => `
        <div class="agenda-opciones agenda-mes" data-tipo="dia">
          ${'<span></span>'.repeat(mes.huecos)}
          ${mes.dias
            .map(d =>
              d.libre
                ? opcion('dia', d.largo, d.numero, d.largo === elegido).replace('<input', `<input aria-label="${d.largo}"`)
                : `<span class="agenda-no">${d.numero}</span>`
            )
            .join('')}
        </div>`
      )
      .join('')
    const conElegido = [...caja.children].findIndex(mes => mes.querySelector(':checked'))
    mostrarMes(Math.max(0, conElegido))
  }

  pintar()
  pasos.forEach(b => b.addEventListener('click', () => mostrarMes(visible + Number(b.dataset.mes))))

  // Una pestaña abierta desde ayer ofrecería un día que ya empezó.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && hoyChile() !== hoy) pintar()
  })
}

export function initAgenda() {
  const form = document.getElementById('formAgenda')
  if (!form) return

  const aviso = document.getElementById('avisoAgenda')
  const puntos = document.getElementById('agendaPuntos')
  const btnCorreo = document.getElementById('btnAgendaCorreo')

  initCalendario(form)

  const motivo = () => agenda.motivos.find(m => m.id === form.elements.motivo.value)
  const pintarPuntos = () => (puntos.innerHTML = puntosDe(motivo()))

  const pedido = new URLSearchParams(location.search).get('motivo')
  if (agenda.motivos.some(m => m.id === pedido)) {
    form.elements.motivo.value = pedido
    pintarPuntos()
  }
  form.addEventListener('change', e => {
    if (e.target.name === 'motivo') pintarPuntos()
  })

  function mostrar(texto, tipo) {
    aviso.textContent = texto
    aviso.className = `contacto-aviso visible ${tipo}`
  }

  function valido() {
    if (form.checkValidity()) return true
    const falta = form.querySelector('input:invalid')
    const textos = {
      dia: 'Falta elegir el día.',
      hora: 'Falta elegir la hora.',
      nombre: 'Falta su nombre.',
      correo: 'Revise su correo.',
    }
    mostrar(textos[falta.name], 'malo')
    // Un radio de un mes oculto no recibe el foco: se usa el mes a la vista.
    ;(falta.name === 'dia' ? form.querySelector('.agenda-mes:not([hidden]) input') : falta).focus()
    return false
  }

  const datos = () => ({
    motivo: motivo().label,
    dia: form.elements.dia.value,
    hora: form.elements.hora.value,
    nombre: form.elements.nombre.value.trim(),
    correo: form.elements.correo.value.trim(),
  })

  form.addEventListener('submit', async evento => {
    evento.preventDefault()
    if (!valido()) return
    const d = datos()
    btnCorreo.disabled = true
    mostrar('Enviando…', 'nota')
    try {
      const { ok, mensaje } = await enviarCorreo({
        Nombre: d.nombre,
        Correo: d.correo,
        Motivo: d.motivo,
        Día: d.dia,
        Hora: `${d.hora} (Chile)`,
        _subject: `Agenda · ${d.dia}, ${d.hora} · ${d.motivo} · ${d.nombre}`,
        _honey: form.elements['_honey'].value,
      })
      if (ok) mostrar(`Pedido enviado: ${d.dia}, ${d.hora}. Le confirmo a ${d.correo}.`, 'ok')
      else mostrar(mensaje, 'nota')
    } catch (error) {
      console.error('No se pudo enviar el pedido de hora:', error)
      mostrar(`No se pudo enviar. Escríbame a ${contacto.correo}.`, 'malo')
    } finally {
      btnCorreo.disabled = false
    }
  })

  document.getElementById('btnAgendaWhatsapp')?.addEventListener('click', () => {
    if (!valido()) return
    const d = datos()
    const texto =
      `Hola Jesús, quiero agendar 20 minutos.\n\n` +
      `Motivo: ${d.motivo}\nDía: ${d.dia}\nHora: ${d.hora} (Chile)\nNombre: ${d.nombre}\nCorreo: ${d.correo}`
    window.open(`${enlaceWhatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener')
    mostrar('Se abrió WhatsApp con el pedido listo: solo falta enviarlo.', 'ok')
  })
}
