import { contacto } from '../data/contacto.js'
import { site } from '../data/site.js'
import { camposOcultos, enlace, envioDirecto, icono, seccion } from '../nucleo/html.js'

export function renderContacto() {
  const contenido = `
  <div class="contacto">
    <form class="formulario" ${envioDirecto(contacto.correo)} data-formulario data-anim="subir"
          data-telefono="${contacto.whatsapp}"
          data-asunto="Contacto web · {motivo} · {nombre}"
          data-hecho="Mensaje enviado. Le respondo a {correo}."
          data-saludo="Hola Jesús, le escribo desde su sitio."
          data-fallo="No se pudo enviar. Escríbame a ${contacto.correo}.">
      <div class="campos">
        <div class="campo">
          <label for="c-nombre">Nombre</label>
          <input id="c-nombre" name="nombre" type="text" required maxlength="80" autocomplete="name" data-campo="Nombre" data-falta="Falta su nombre.">
        </div>
        <div class="campo">
          <label for="c-correo">Correo</label>
          <input id="c-correo" name="correo" type="email" required maxlength="120" autocomplete="email" data-campo="Correo" data-falta="Revise su correo.">
        </div>
        <div class="campo campo--ancho">
          <label for="c-motivo">Motivo</label>
          <select id="c-motivo" name="motivo" data-campo="Motivo">${contacto.motivos.map(m => `<option>${m}</option>`).join('')}</select>
        </div>
        <div class="campo campo--ancho">
          <label for="c-mensaje">Mensaje</label>
          <textarea id="c-mensaje" name="mensaje" rows="4" required maxlength="2000" data-campo="Mensaje" data-falta="Falta el mensaje."></textarea>
        </div>
      </div>
      ${camposOcultos('Contacto web (sin JavaScript)')}
      <div class="acciones">
        <button class="btn btn--primario" type="submit">${icono('send')}<span>Enviar</span></button>
        <button class="btn btn--linea" type="button" data-whatsapp>${icono('whatsapp')}<span>Por WhatsApp</span></button>
        <p class="legal">Uso sus datos solo para responderle. <a href="${site.privacidad}">Privacidad</a></p>
      </div>
      <p class="aviso" role="status" aria-live="polite"></p>
    </form>
    <ul class="canales plano" data-anim="lateral" style="--orden:2">
      ${contacto.canales
        .map(c => `<li>${icono(c.icono)}<span>${c.nombre}</span>${c.href ? enlace(c.valor, c.href) : `<strong>${c.valor}</strong>`}</li>`)
        .join('')}
    </ul>
  </div>`
  return seccion({ id: 'contacto', nombre: 'Contacto', rotulo: contacto.rotulo, titulo: contacto.titulo, contenido })
}
