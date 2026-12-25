/* ============================================================
   AGENDA — calendario y motivo (el envío, en nucleo/formulario.js)
   ============================================================ */

import { mesesDisponibles } from '../agenda/calendario.js'
import { h } from '../nucleo/dom.js'
import { hoyEnChile } from '../nucleo/hoy.js'

export function initAgenda() {
  const form = document.getElementById('formAgenda')
  const caja = document.getElementById('agendaDias')
  const titulo = document.getElementById('agendaMes')
  const pasos = [...form.querySelectorAll('[data-mes]')]
  let hoy, meses, visible

  function mostrarMes(i) {
    visible = i
    titulo.textContent = meses[i].nombre
    ;[...caja.children].forEach((mes, n) => (mes.hidden = n !== i))
    pasos[0].disabled = i === 0
    pasos[1].disabled = i === meses.length - 1
  }

  const dia = (d, elegido) =>
    d.libre
      ? h(
          'label',
          { class: 'opcion' },
          h('input', {
            type: 'radio', name: 'dia', value: d.largo, required: true, checked: d.largo === elegido,
            'aria-label': d.largo, 'data-campo': 'Día', 'data-falta': 'Falta elegir el día.',
          }),
          h('span', {}, String(d.numero)),
        )
      : h('span', { class: 'no' }, String(d.numero))

  /* Todos los meses están en la página y se muestra uno: así el día elegido y
     la validación del navegador siguen valiendo al mirar otro mes. */
  function pintar() {
    const elegido = form.elements.dia?.value
    hoy = hoyEnChile()
    meses = mesesDisponibles(hoy)
    caja.replaceChildren(
      ...meses.map(mes =>
        h('div', { class: 'opciones opciones--dia' }, Array.from({ length: mes.huecos }, () => h('span')), mes.dias.map(d => dia(d, elegido))),
      ),
    )
    mostrarMes(Math.max(0, [...caja.children].findIndex(mes => mes.querySelector(':checked'))))
  }

  pintar()
  pasos.forEach(b => b.addEventListener('click', () => mostrarMes(visible + Number(b.dataset.mes))))
  // Una pestaña abierta desde ayer ofrecería un día que ya empezó.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && hoyEnChile() !== hoy) pintar()
  })

  const listas = [...document.querySelectorAll('[data-puntos]')]
  const pintarPuntos = () => listas.forEach(l => (l.hidden = l.dataset.puntos !== form.elements.motivo.value))
  const pedido = new URLSearchParams(location.search).get('motivo')
  if (listas.some(l => l.dataset.puntos === pedido)) form.elements.motivo.value = pedido
  pintarPuntos()
  form.addEventListener('change', e => e.target.name === 'motivo' && pintarPuntos())
}
