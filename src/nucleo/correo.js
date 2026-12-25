/* ============================================================
   CORREO — envío de formularios por FormSubmit
   (núcleo común: ver tokens.css)
   ============================================================ */

/**
 * @param {string} buzon   Correo que recibe.
 * @param {Object} campos  Lo que se ve en el correo, más `_subject` y `_honey`.
 *        La trampa hay que reenviarla: FormSubmit solo descarta a un robot si
 *        el campo le llega.
 * @returns {Promise<{ok: boolean, mensaje?: string}>} `ok: false` es el buzón
 *        sin activar: FormSubmit responde 200 con success:"false", y se enseña
 *        SU mensaje en vez de un «enviado» que sería mentira.
 * @throws si la red o el servicio fallan.
 */
export async function enviarCorreo(buzon, campos) {
  const respuesta = await fetch(`https://formsubmit.co/ajax/${buzon}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    // El captcha de FormSubmit saca al visitante a otra página.
    body: JSON.stringify({ ...campos, _template: 'table', _captcha: 'false' }),
  })
  const cuerpo = await respuesta.json().catch(() => ({}))
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`)
  if (String(cuerpo.success) === 'false') return { ok: false, mensaje: cuerpo.message || 'El envío quedó pendiente de confirmación.' }
  return { ok: true }
}

/** Escribe el estado de un formulario. `tipo`: 'nota' | 'ok' | 'malo'. */
export function avisar(nodo, texto, tipo = 'nota') {
  nodo.textContent = texto
  nodo.dataset.tipo = tipo
}
