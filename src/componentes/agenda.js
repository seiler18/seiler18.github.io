import { agenda } from '../data/agenda.js'
import { contacto } from '../data/contacto.js'
import { site } from '../data/site.js'
import { camposOcultos, envioDirecto, icono, seccion } from '../nucleo/html.js'

/* ============================================================
   AGENDA — motivo, día, hora y datos en un solo formulario

   Las opciones son radios nativos con aspecto de ficha: el teclado, el lector
   de pantalla y `required` funcionan sin código propio. Los días los pone
   src/cliente/agenda.js, porque dependen de la fecha.
   ============================================================ */

const opcion = (nombre, valor, contenido, extra = '') =>
  `<label class="opcion"><input type="radio" name="${nombre}" value="${valor}" required ${extra}><span>${contenido}</span></label>`

export function renderAgenda() {
  const contenido = `
  <div class="agenda">
    <form class="formulario agenda-form" id="formAgenda" ${envioDirecto(contacto.correo)} data-formulario data-anim="subir"
          data-telefono="${contacto.whatsapp}"
          data-asunto="Agenda · {dia}, {hora} · {motivo} · {nombre}"
          data-hecho="Pedido enviado: {dia}, {hora}. Le confirmo a {correo}."
          data-saludo="Hola Jesús, quiero agendar 20 minutos."
          data-abierto="Se abrió WhatsApp con el pedido listo: solo falta enviarlo."
          data-fallo="No se pudo enviar. Escríbame a ${contacto.correo}.">
      <fieldset>
        <legend>Motivo</legend>
        <div class="opciones opciones--motivo">${agenda.motivos
          .map((m, i) => opcion('motivo', m.id, `${icono(m.icono)}${m.label}`, `data-campo="Motivo" data-valor="${m.label}"${i ? '' : ' checked'}`))
          .join('')}</div>
      </fieldset>
      <div class="agenda-cuando">
        <fieldset>
          <legend>Día</legend>
          <div class="mes-barra">
            <button class="btn-icono" type="button" data-mes="-1" aria-label="Mes anterior">${icono('chevron-left')}</button>
            <strong id="agendaMes" aria-live="polite"></strong>
            <button class="btn-icono" type="button" data-mes="1" aria-label="Mes siguiente">${icono('chevron-right')}</button>
          </div>
          <div class="semana" aria-hidden="true">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<span>${d}</span>`).join('')}</div>
          <div id="agendaDias"><noscript><p class="campo"><input type="date" name="dia" required aria-label="Día, de lunes a viernes"></p></noscript></div>
        </fieldset>
        <div class="agenda-datos">
          <fieldset>
            <legend>Hora de Chile</legend>
            <div class="opciones opciones--hora">${agenda.horas.map(x => opcion('hora', x, x, `data-campo="Hora" data-valor="${x} (Chile)" data-falta="Falta elegir la hora."`)).join('')}</div>
          </fieldset>
          <div class="campo">
            <label for="ag-nombre">Nombre</label>
            <input id="ag-nombre" name="nombre" type="text" required maxlength="80" autocomplete="name" data-campo="Nombre" data-falta="Falta su nombre.">
          </div>
          <div class="campo">
            <label for="ag-correo">Correo</label>
            <input id="ag-correo" name="correo" type="email" required maxlength="120" autocomplete="email" data-campo="Correo" data-falta="Revise su correo.">
          </div>
        </div>
      </div>
      ${camposOcultos('Agenda (sin JavaScript)')}
      <div class="acciones">
        <button class="btn btn--primario" type="submit">${icono('calendar-check')}<span>Pedir esta hora</span></button>
        <button class="btn btn--linea" type="button" data-whatsapp>${icono('whatsapp')}<span>Pedir por WhatsApp</span></button>
        <p class="legal">Uso sus datos solo para responderle. <a href="${site.privacidad}">Privacidad</a></p>
      </div>
      <p class="aviso" role="status" aria-live="polite"></p>
    </form>
    <aside class="agenda-puntos plano" data-anim="lateral" style="--orden:2" aria-live="polite">
      <h3>${agenda.tituloPuntos}</h3>
      ${agenda.motivos.map((m, i) => `<ol data-puntos="${m.id}"${i ? ' hidden' : ''}>${m.puntos.map(p => `<li>${p}</li>`).join('')}</ol>`).join('')}
    </aside>
  </div>`
  return seccion({ id: 'agenda', nombre: 'Agenda', rotulo: agenda.rotulo, titulo: agenda.titulo, bajada: agenda.bajada, contenido })
}
