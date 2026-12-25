import { trabajo } from '../data/trabajo.js'
import { icono, seccion } from '../nucleo/html.js'
import { dibujo } from './dibujos.js'

const puerta = (p, i) => `
  <li class="puerta" data-anim="subir" style="--orden:${i}">
    <div class="puerta-dibujo plano">${dibujo(p.dibujo)}</div>
    <div class="puerta-texto">
      <h3>${p.titulo}</h3>
      <p>${p.texto}</p>
      <a class="puerta-enlace" href="${p.enlace.href}"${p.enlace.externo ? ' target="_blank" rel="noopener noreferrer"' : ''}>${p.enlace.label}${icono(p.enlace.externo ? 'arrow-up-right' : 'arrow-right')}</a>
    </div>
  </li>`

export const renderTrabajo = () =>
  seccion({
    id: 'trabajo',
    nombre: 'En qué trabajo',
    rotulo: trabajo.rotulo,
    titulo: trabajo.titulo,
    contenido: `<ul class="puertas">${trabajo.puertas.map(puerta).join('')}</ul>`,
  })
