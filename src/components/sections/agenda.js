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
          <div class="agenda-opciones" data-tipo="dia" id="agendaDias"></div>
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

/**
 * Los próximos días hábiles, desde mañana.
 * Se parte de la fecha DE CHILE y se avanza en UTC a mediodía: con la zona
 * del visitante, alguien en España de madrugada vería el día corrido.
 */
export function proximosDias(ahora = new Date()) {
  const [a, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago' })
    .format(ahora)
    .split('-')
    .map(Number)
  const formato = opciones => new Intl.DateTimeFormat('es-CL', { timeZone: 'UTC', ...opciones })
  const dias = []
  for (let n = 1; dias.length < agenda.diasVisibles; n++) {
    const fecha = new Date(Date.UTC(a, m - 1, d + n, 12))
    if (!agenda.diasSemana.includes(fecha.getUTCDay())) continue
    if (agenda.feriados.includes(fecha.toISOString().slice(5, 10))) continue
    dias.push({
      largo: formato({ weekday: 'long', day: 'numeric', month: 'long' }).format(fecha),
      semana: formato({ weekday: 'short' }).format(fecha).replace('.', ''),
      numero: fecha.getUTCDate(),
      mes: formato({ month: 'short' }).format(fecha).replace('.', ''),
    })
  }
  return dias
}

export function initAgenda() {
  const form = document.getElementById('formAgenda')
  if (!form) return

  const aviso = document.getElementById('avisoAgenda')
  const puntos = document.getElementById('agendaPuntos')
  const btnCorreo = document.getElementById('btnAgendaCorreo')

  document.getElementById('agendaDias').innerHTML = proximosDias()
    .map(d => opcion('dia', d.largo, `<small>${d.semana}</small><b>${d.numero}</b><small>${d.mes}</small>`))
    .join('')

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
    falta.focus()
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
