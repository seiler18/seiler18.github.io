/* ============================================================
   FORMULARIOS — validación y envío por correo o WhatsApp
   (núcleo común: ver tokens.css)

   Todo se declara en el HTML, así un formulario nuevo no necesita código:

     <form ${envioDirecto('correo@x')} data-formulario data-telefono="569…"
           data-asunto="Contacto · {nombre}" data-hecho="Enviado. Le respondo a {correo}."
           data-saludo="Hola Jesús…" data-fallo="No se pudo enviar. Escríbame a …">
       <input name="nombre" data-campo="Nombre" data-falta="Falta su nombre." required>
       <button type="submit">…</button> <button type="button" data-whatsapp>…</button>
       <p class="aviso" role="status"></p>

   Las {llaves} se reemplazan por el valor del campo con ese `name`; `data-campo`
   es el rótulo con que sale en el correo y en WhatsApp.
   ============================================================ */

import { avisar, enviarCorreo } from './correo.js'

export function initFormularios() {
  for (const form of document.querySelectorAll('form[data-formulario]')) preparar(form)
}

/** Lo que está lleno, en el orden del formulario: { rotulos: { Rótulo: valor }, nombres: { name: valor } }. */
function leer(form) {
  const rotulos = {}
  const nombres = {}
  for (const c of form.querySelectorAll('[data-campo]')) {
    if (c.type === 'radio' && !c.checked) continue
    const valor = (c.dataset.valor || c.selectedOptions?.[0].text || c.value).trim()
    if (valor) rotulos[c.dataset.campo] = nombres[c.name] = valor
  }
  return { rotulos, nombres }
}

/** Un campo que quedó vacío se va con su separador: «ISO ·  · Ana» → «ISO · Ana». */
const rellenar = (plantilla, datos) =>
  (plantilla || '').replace(/\{([^}]+)\}/g, (_, k) => datos[k] ?? '').replace(/· +(?=·)/g, '')

function preparar(form) {
  const aviso = form.querySelector('.aviso')
  const enviar = form.querySelector('[type="submit"]')
  form.noValidate = true

  function valido() {
    for (const c of form.querySelectorAll('[aria-invalid]')) c.removeAttribute('aria-invalid')
    if (form.checkValidity()) return true
    // Se marcan todos y se avisa del primero.
    const faltan = form.querySelectorAll('input:invalid, select:invalid, textarea:invalid')
    for (const c of faltan) if (c.type !== 'radio') c.setAttribute('aria-invalid', 'true')
    const falta = faltan[0]
    avisar(aviso, falta.dataset.falta || falta.validationMessage, 'malo')
    // Un radio dentro de algo oculto no recibe el foco: se usa uno a la vista.
    const visible = [...form.querySelectorAll(`[name="${falta.name}"]`)].find(c => c.checkVisibility?.() ?? true)
    ;(visible || falta).focus()
    return false
  }

  form.addEventListener('input', e => e.target.removeAttribute('aria-invalid'))

  form.addEventListener('submit', async evento => {
    evento.preventDefault()
    if (!valido()) return
    const { rotulos, nombres } = leer(form)
    enviar.disabled = true
    avisar(aviso, form.dataset.enviando || 'Enviando…')
    try {
      const { ok, mensaje } = await enviarCorreo(form.action.split('/').pop(), {
        ...rotulos,
        _subject: rellenar(form.dataset.asunto, nombres),
        _replyto: nombres.correo,
        _honey: form.elements._honey?.value || '',
      })
      avisar(aviso, ok ? rellenar(form.dataset.hecho, nombres) : mensaje, ok ? 'ok' : 'nota')
      if (ok) form.dispatchEvent(new CustomEvent('formulario:enviado', { bubbles: true }))
    } catch (error) {
      console.error('No se pudo enviar el formulario:', error)
      avisar(aviso, form.dataset.fallo, 'malo')
    } finally {
      enviar.disabled = false
    }
  })

  form.querySelector('[data-whatsapp]')?.addEventListener('click', () => {
    if (!valido()) return
    const { rotulos, nombres } = leer(form)
    const texto = `${rellenar(form.dataset.saludo, nombres)}\n\n${Object.entries(rotulos).map(([k, v]) => `${k}: ${v}`).join('\n')}`
    open(`https://wa.me/${form.dataset.telefono}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener')
    avisar(aviso, form.dataset.abierto || 'Se abrió WhatsApp con el mensaje listo: solo falta enviarlo.', 'ok')
  })
}
