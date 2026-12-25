import { proyectos } from '../data/proyectos.js'
import { privacidad } from '../data/privacidad.js'
import { site } from '../data/site.js'
import { listaProyectos } from '../componentes/proyectos.js'
import { cabezaDeHoja, marco } from '../nucleo/armazon.js'
import { boton, titular } from '../nucleo/html.js'

const fechaLarga = iso => new Intl.DateTimeFormat('es-CL', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T12:00Z`))

/** La lista completa, para quien llega a /proyectos/ sin pasar por la portada. */
export const paginaProyectos = {
  ruta: '/proyectos/',
  titulo: 'Proyectos de software y sitios web | Jesús Seiler',
  descripcion: `${proyectos.length} proyectos publicados de Jesús Seiler: marketplace, finanzas, video, música, ventas, Windows, normas ISO y sitios web.`,
  datos: [
    {
      '@type': 'ItemList',
      name: 'Proyectos de Jesús Seiler',
      itemListElement: proyectos.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nombre, url: p.ficha ? `${site.url}proyectos/${p.slug}/` : p.enlace.href })),
    },
  ],
  cuerpo: () =>
    marco(site, `${cabezaDeHoja(site, { pasos: [{ nombre: 'Proyectos' }], titulo: 'Proyectos publicados' })}<div class="ancho texto-cuerpo">${listaProyectos()}</div>`, { actual: 'proyectos' }),
}

export const paginaPrivacidad = {
  ruta: '/privacidad/',
  titulo: 'Privacidad | Jesús Seiler',
  descripcion: 'Qué datos recibo por los formularios de mis sitios, por dónde pasan, qué queda en su navegador y cómo pedir que los borre.',
  modificado: privacidad.actualizado,
  cuerpo: () =>
    marco(
      site,
      `${cabezaDeHoja(site, { pasos: [{ nombre: 'Privacidad' }], titulo: privacidad.titulo, bajada: privacidad.bajada })}
      <div class="ancho texto-cuerpo"><div class="prosa">${privacidad.contenido}<p><small>Actualizado el ${fechaLarga(privacidad.actualizado)}.</small></p></div></div>`,
    ),
}

/* El tablero se corta y el camión frena en el borde. */
const cortado = `
  <svg class="dibujo" viewBox="0 0 700 170" aria-hidden="true" data-dibujo>
    <path class="t" pathLength="1" style="--o:0" d="M0 96H300l-9 8 12 9-8 11H0"/>
    <path class="t" pathLength="1" style="--o:4" d="M700 96H420l7 9-11 8 9 11h275"/>
    <path class="t fino" pathLength="1" style="--o:8" d="M60 124V170M160 124V170M540 124V170M640 124V170"/>
    <path class="eje" d="M303 110H416"/>
    <g transform="translate(236 96) scale(1.25)">
      <path class="t" pathLength="1" style="--o:14" d="M-37-9v-24h45v24zM10-9v-19h13l9 10v9z"/>
      <circle class="t" pathLength="1" style="--o:16" cx="-22" cy="-6" r="6"/><circle class="t" pathLength="1" style="--o:16" cx="21" cy="-6" r="6"/>
    </g>
    <path class="t vivo grueso" pathLength="1" style="--o:22" d="M360 24V62M360 74v.1"/>
  </svg>`

export const pagina404 = {
  ruta: '/404.html',
  titulo: 'Página no encontrada | Jesús Seiler',
  descripcion: 'Esta dirección no existe en seiler18.github.io.',
  indexar: false,
  cuerpo: () =>
    marco(
      site,
      `<div class="lamina plano"><div class="ancho perdida">
        ${cortado}
        ${titular('Esta página no existe', { etiqueta: 'h1' })}
        <div class="acciones acciones--centro">${boton({ label: 'Ir al inicio', href: '/', icono: 'house' })}${boton({ label: 'Ver proyectos', href: '/proyectos/', icono: 'folder-kanban', tipo: 'linea' })}</div>
      </div></div>`,
    ),
}
