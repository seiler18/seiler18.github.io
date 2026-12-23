import { endpointCorreo } from '../data/contacto.js'

/**
 * Envía un formulario por FormSubmit. Lo comparten Contacto y Agenda.
 *
 * @param {Object} campos  Lo que se ve en el correo, más `_subject` y `_honey`.
 *        La trampa (`_honey`) hay que reenviarla: FormSubmit solo puede
 *        descartar el envío de un bot si el campo le llega en el cuerpo.
 * @returns {Promise<{ok: boolean, mensaje?: string}>} `ok: false` es el buzón
 *        sin activar: FormSubmit responde 200 con success:"false", y hay que
 *        enseñar SU mensaje en vez de un «enviado» que sería mentira.
 * @throws si la red o el servicio fallan.
 */
export async function enviarCorreo(campos) {
  const respuesta = await fetch(endpointCorreo, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    // El captcha de FormSubmit saca al visitante a otra página; con la trampa
    // sobra para el spam que recibe un sitio así.
    body: JSON.stringify({ ...campos, _template: 'table', _captcha: 'false' }),
  })
  const cuerpo = await respuesta.json().catch(() => ({}))
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
  if (cuerpo.success === 'false' || cuerpo.success === false) {
    return { ok: false, mensaje: cuerpo.message || 'El envío quedó pendiente de confirmación.' }
  }
  return { ok: true }
}
