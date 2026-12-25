import { site } from '../data/site.js'
import {
  ARMAZONES, BUZON, EJEMPLO, OBJETIVOS, PALETAS, PASOS, PLAZOS, SECCIONES, TIENE, TIPOGRAFIAS, TOPE_BARRA, textos,
} from '../data/configurador.js'
import { migas } from '../nucleo/armazon.js'
import { camposOcultos, envioDirecto, escapar, icono, titular } from '../nucleo/html.js'

/* ============================================================
   CONFIGURADOR — cinco pasos y la maqueta

   El formulario funciona solo: sin JavaScript se ven los pasos seguidos y se
   envía por POST. La maqueta lleva TODAS las secciones y el navegador solo
   muestra u oculta: así no tiene que escribir HTML.
   ============================================================ */

const base = SECCIONES.filter(s => s.base).map(s => s.id)

/* `data-clave` es el nombre en el estado; `name`, el que llega por correo sin JavaScript. */
function campo({ clave, etiqueta, ayuda, tipo = 'text', ancho, filas, opciones, vacio, atributos = '', falta, nombre = clave }) {
  const id = `cf-${clave}`
  const comun = `id="${id}" name="${nombre}" data-clave="${clave}"${ayuda ? ` aria-describedby="${id}-ayuda"` : ''}${
    falta ? ` required data-falta="${falta}"` : ''
  } ${atributos}`
  const control = opciones
    ? `<select ${comun}><option value="">${vacio}</option>${opciones.map(o => `<option>${o}</option>`).join('')}</select>`
    : filas
      ? `<textarea ${comun} rows="${filas}"></textarea>`
      : `<input type="${tipo}" ${comun}>`
  return `<div class="campo${ancho ? ' campo--ancho' : ''}">
    <label for="${id}">${etiqueta}${falta ? '<span class="conf-obligatorio" aria-hidden="true"> *</span>' : ''}</label>
    ${control}
    ${ayuda ? `<p class="conf-ayuda" id="${id}-ayuda">${ayuda}</p>` : ''}
  </div>`
}

const casilla = ({ grupo, valor, label, desc, marcada, fija }) => `
  <label class="conf-casilla">
    <input type="checkbox" name="${grupo === 'secciones' ? 'seccion' : 'tiene'}_${valor}" value="${escapar(label)}" data-grupo="${grupo}" data-id="${valor}"${
      marcada ? ' checked' : ''
    }${fija ? ' disabled' : ''}>
    <span><strong>${label}</strong><small>${fija ? 'Va siempre' : desc}</small></span>
  </label>`

const elegible = (grupo, valor, marcada, clase, contenido) => `
  <label class="conf-elegible ${clase}">
    <input type="radio" name="${grupo}" value="${valor}" data-clave="${grupo}"${marcada ? ' checked' : ''}>
    ${contenido}
  </label>`

const croquis = {
  topbar: '<path d="M1 14h94M9 8h12M55 8h8M69 8h8M83 8h6M26 29h44M32 37h32M36 47h24M10 56h22v8H10zM37 56h22v8H37zM64 56h22v8H64z"/>',
  sidebar: '<path d="M27 1v70M7 10h13M7 24h13M7 32h13M7 40h13M7 48h13M40 20h40M45 28h30M49 38h22M37 52h24v12H37zM65 52h24v12H65z"/>',
}

const armazon = a =>
  elegible('armazon', a.id, a.id === 'topbar', 'conf-armazon', `
    <span class="conf-tarjeta">
      <svg class="conf-croquis" viewBox="0 0 96 72" aria-hidden="true"><rect x="1" y="1" width="94" height="70" rx="4"/>${croquis[a.id]}</svg>
      <strong>${a.nombre}</strong><small>${a.desc}</small>
    </span>`)

const colores = c =>
  Object.entries(c)
    .map(([k, v]) => `--c-${k}:${v}`)
    .join(';')

const muestraPaleta = p =>
  elegible('paleta', p.id, p.id === 'tech', 'conf-paleta', `
    <span class="conf-tarjeta">
      <span class="conf-mini" style="${colores(p.c)}" aria-hidden="true"><i></i><b></b><s></s><u></u><em></em></span>
      <strong>${p.nombre}</strong><small>${p.para}</small>
    </span>`)

const muestraLetra = t =>
  elegible('tipografia', t.id, t.id === 'raleway', 'conf-letra', `
    <span class="conf-tarjeta">
      <span class="conf-muestra" data-muestra style="--muestra:'${t.titulos}';--peso:${t.peso}" aria-hidden="true">${EJEMPLO.nombre}</span>
      <strong>${t.nombre}</strong><small>${t.siente}</small>
    </span>`)

const aviso = `
  <div class="nota conf-apretada" data-apretada hidden>
    <p>${textos.apretada}</p>
    <button class="btn btn--linea" type="button" data-usar-columna>Usar columna lateral</button>
  </div>`

const PASO = [
  `<div class="campos">
    ${campo({ clave: 'nombre', etiqueta: 'Nombre de la organización', ancho: true, falta: 'Falta el nombre de la organización.', atributos: 'maxlength="100" autocomplete="organization"' })}
    ${campo({ clave: 'nombre_corto', etiqueta: 'Nombre corto', ayuda: 'Para la cabecera en el celular.', atributos: 'maxlength="20"' })}
    ${campo({ clave: 'lema', etiqueta: 'Lema', ayuda: 'Sin comillas.', atributos: 'maxlength="70"' })}
    ${campo({ clave: 'actividad', etiqueta: '¿A qué se dedican?', ayuda: 'Dos o tres frases.', ancho: true, filas: 3, falta: 'Cuente a qué se dedican.' })}
    ${campo({ clave: 'publico', etiqueta: '¿Quién tiene que entrar al sitio?', ayuda: 'Por ejemplo: jefes de logística de empresas medianas.', ancho: true, filas: 2 })}
    ${campo({ clave: 'objetivo', etiqueta: 'Si el sitio funciona, ¿qué habrá pasado?', ancho: true, opciones: OBJETIVOS, vacio: 'Elija una' })}
  </div>`,
  `<fieldset>
    <legend>Marque solo lo que tenga contenido</legend>
    <div class="conf-casillas">${SECCIONES.map(s =>
      casilla({ grupo: 'secciones', valor: s.id, label: s.label, desc: s.desc, marcada: base.includes(s.id), fija: s.fijo }),
    ).join('')}</div>
  </fieldset>
  ${aviso}`,
  `<fieldset>
    <legend>Navegación</legend>
    <div class="conf-armazones">${ARMAZONES.map(armazon).join('')}</div>
  </fieldset>
  ${aviso}
  <fieldset>
    <legend>Color</legend>
    <div class="conf-paletas">${PALETAS.map(muestraPaleta).join('')}</div>
  </fieldset>
  <fieldset>
    <legend>Letra</legend>
    <div class="conf-letras">${TIPOGRAFIAS.map(muestraLetra).join('')}</div>
  </fieldset>`,
  `<fieldset>
    <legend class="solo-lector">Lo que ya tiene</legend>
    <div class="conf-casillas">${TIENE.map(t => casilla({ grupo: 'tiene', valor: t.id, label: t.label, desc: t.desc })).join('')}</div>
  </fieldset>
  <div class="campos">
    ${campo({ clave: 'correo_sitio', etiqueta: 'Correo del sitio', tipo: 'email', ayuda: 'Ahí le llegarán los mensajes.', atributos: 'maxlength="120"' })}
    ${campo({ clave: 'whatsapp_sitio', etiqueta: 'WhatsApp del sitio', tipo: 'tel', ayuda: 'Así: 56912345678. Vacío, sin botón.', atributos: 'maxlength="20" inputmode="numeric"' })}
    ${campo({ clave: 'plazo', etiqueta: '¿Para cuándo lo necesita?', ancho: true, opciones: PLAZOS, vacio: 'Sin fecha concreta' })}
    ${campo({ clave: 'extra', etiqueta: 'Algo más que deba saber', ayuda: 'Sitios que le gustan, colores de su marca.', ancho: true, filas: 3 })}
  </div>`,
  `<div class="campos">
    ${campo({ clave: 'contacto_nombre', etiqueta: 'Su nombre', ancho: true, falta: 'Falta su nombre.', atributos: 'maxlength="80" autocomplete="name"' })}
    ${campo({ clave: 'contacto_correo', etiqueta: 'Su correo', nombre: 'email', tipo: 'email', falta: 'Revise su correo.', atributos: 'maxlength="120" autocomplete="email"' })}
    ${campo({ clave: 'contacto_tel', etiqueta: 'Teléfono (opcional)', tipo: 'tel', atributos: 'maxlength="30" autocomplete="tel"' })}
  </div>
  <p class="conf-legal">Uso sus datos solo para responderle. <a href="${site.privacidad}">Privacidad</a></p>`,
]

const regla = `
  <nav class="conf-regla" aria-label="Pasos">
    <ol>${PASOS.map(
      (p, i) =>
        `<li><button type="button" data-ir-paso="${i}" aria-label="Paso ${i + 1}: ${p}"${i ? '' : ' aria-current="step"'}><span>${i + 1}</span></button></li>`,
    ).join('')}</ol>
    <p aria-hidden="true" data-cuenta>Paso 1 de ${PASOS.length}</p>
  </nav>`

const formulario = () => `
  <form class="formulario conf-form" id="conf-form" ${envioDirecto(BUZON)}>
    ${regla}
    <p class="solo-lector" aria-live="polite" data-anuncio></p>
    ${PASOS.map(
      (p, i) => `<section class="conf-paso" data-paso="${i}" aria-labelledby="conf-paso-${i}">
      <h2 id="conf-paso-${i}" tabindex="-1">${p}</h2>
      ${PASO[i]}
    </section>`,
    ).join('')}
    ${camposOcultos('Briefing web (sin JavaScript)')}
    <div class="conf-acciones">
      <button class="btn btn--linea" type="button" data-atras hidden>${icono('arrow-left')}<span>Atrás</span></button>
      <button class="btn btn--primario" type="button" data-siguiente hidden><span>Siguiente</span>${icono('arrow-right')}</button>
      <button class="btn btn--primario" type="submit" data-enviar>${icono('send')}<span>Enviar el briefing</span></button>
      <button class="btn btn--texto" type="button" data-descargar hidden>${icono('download')}<span>Descargar el briefing</span></button>
    </div>
    <p class="aviso" role="status" aria-live="polite"></p>
  </form>`

/* ----------------------- LA MAQUETA ----------------------- */

const renglones = (n = 3) => `<span class="mq-renglones">${'<i></i>'.repeat(n)}</span>`
const repetir = (n, pieza) => Array.from({ length: n }, (_, i) => pieza(i)).join('')

const tarjetas = iconos =>
  `<div class="mq-rejilla">${iconos.map(i => `<div class="mq-tarjeta"><span class="mq-sello">${icono(i)}</span><b></b>${renglones(2)}</div>`).join('')}</div>`

const CUERPO = {
  nosotros: `<div class="mq-dos"><div>${renglones(5)}<span class="mq-boton mq-boton--linea">Saber más</span></div><div class="mq-foto"></div></div>`,
  servicios: tarjetas(['wrench', 'shield-check', 'layers']),
  proyectos: `<div class="mq-rejilla">${repetir(3, () => `<div class="mq-obra"><div class="mq-foto"></div><b></b>${renglones(1)}</div>`)}</div>`,
  equipo: `<div class="mq-rejilla">${repetir(3, () => `<div class="mq-persona"><span class="mq-cara">${icono('user-round')}</span><b></b>${renglones(1)}</div>`)}</div>`,
  precios: `<div class="mq-rejilla">${repetir(
    3,
    i => `<div class="mq-tarjeta mq-plan${i === 1 ? ' mq-plan--mayor' : ''}"><b></b><span class="mq-precio"></span>${renglones(3)}<span class="mq-boton${i === 1 ? '' : ' mq-boton--linea'}">Elegir</span></div>`,
  )}</div>`,
  preguntas: `<div class="mq-lista">${repetir(3, () => `<div class="mq-pregunta"><b></b>${icono('plus')}</div>`)}</div>`,
  testimonios: `<div class="mq-rejilla mq-rejilla--dos">${repetir(2, () => `<div class="mq-tarjeta">${icono('quote')}${renglones(3)}<span class="mq-firma"><i></i><b></b></span></div>`)}</div>`,
  ubicacion: `<div class="mq-dos"><div class="mq-mapa">${icono('map-pin')}</div><div><b class="mq-barrita"></b>${renglones(2)}<b class="mq-barrita"></b>${renglones(2)}</div></div>`,
  contacto: `<div class="mq-formulario"><span></span><span></span><span class="mq-alto"></span><span class="mq-boton">Enviar</span></div>`,
}

const seccionMaqueta = s => `
  <div class="mq-seccion" data-mq="${s.id}"${s.base ? '' : ' hidden'}>
    <p class="mq-titulo">${s.titulo || s.label}</p>
    <span class="mq-cota"></span>
    ${CUERPO[s.id]}
  </div>`

/* Los colores de la primera paleta van en el HTML: sin ellos la maqueta se veía
   negra hasta que llegaba el módulo, que después los cambia. */
const aspectoInicial = [
  ...Object.entries(PALETAS[0].c).map(([k, v]) => `--p-${k}:${v}`),
  `--mq-titulos:'${TIPOGRAFIAS[0].titulos}'`,
  `--mq-texto:'${TIPOGRAFIAS[0].texto}'`,
  `--mq-peso:${TIPOGRAFIAS[0].peso}`,
].join(';')

const maqueta = () => `
  <div class="navegador" data-navegador data-vista="escritorio">
    <div class="navegador-barra">
      <span class="navegador-puntos" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="navegador-direccion">${icono('lock')}<span data-direccion>${EJEMPLO.dominio}.cl</span></span>
      <div class="navegador-vistas" role="group" aria-label="Tamaño de pantalla">
        <button type="button" data-ver="escritorio" aria-pressed="true">Escritorio</button>
        <button type="button" data-ver="celular" aria-pressed="false">Celular</button>
      </div>
    </div>
    <div class="navegador-lienzo">
      <div class="mq" data-maqueta data-armazon="topbar" style="${aspectoInicial}">
        <div class="mq-barra" aria-hidden="true">
          <span class="mq-marca"><span class="mq-mono" data-mono>SE</span><span data-corto>${EJEMPLO.nombre}</span></span>
          <span class="mq-menu">${SECCIONES.map((s, i) => `<span data-enlace="${s.id}"${i ? '' : ' class="activo"'}${s.base ? '' : ' hidden'}>${s.menu}</span>`).join('')}</span>
          <span class="mq-hamburguesa">${icono('menu')}</span>
        </div>
        <div class="mq-rollo" role="group" tabindex="0" aria-label="Maqueta del sitio de ${EJEMPLO.nombre}">
          <div aria-hidden="true">
          <div class="mq-portada" data-mq="inicio">
            <p class="mq-sobre" data-sobre>${EJEMPLO.eyebrow}</p>
            <p class="mq-nombre" data-nombre>${EJEMPLO.nombre}</p>
            <p class="mq-lema" data-lema hidden></p>
            <p class="mq-bajada" data-bajada>${EJEMPLO.bajada}</p>
            <p class="mq-botones"><span class="mq-boton">Ver más</span><span class="mq-boton mq-boton--linea">Contacto</span></p>
          </div>
          ${SECCIONES.filter(s => s.id !== 'inicio').map(seccionMaqueta).join('')}
          <div class="mq-pie">
            <span>© ${new Date().getFullYear()} <span data-nombre>${EJEMPLO.nombre}</span></span>
            <span data-pie-correo hidden></span>
          </div>
          </div>
        </div>
        <span class="mq-whatsapp" aria-hidden="true" data-whatsapp-mq hidden>${icono('whatsapp')}</span>
      </div>
    </div>
  </div>`

export function renderConfigurador() {
  return `
  <header class="lamina texto-cabeza conf-cabeza plano">
    <div class="ancho">
      ${migas([{ nombre: 'Inicio', href: '/' }, { nombre: 'Configurador' }])}
      ${titular(textos.titulo, { etiqueta: 'h1' })}
      <p class="bajada" data-anim="subir">${textos.bajada}</p>
    </div>
  </header>
  <div class="ancho conf-banco" data-configurador data-tope="${TOPE_BARRA}">
    <div class="conf-columna">${formulario()}</div>
    <aside class="conf-vista" aria-label="Vista previa" data-hueco>${maqueta()}</aside>
    <button class="btn btn--primario conf-ver" type="button" data-abrir-maqueta hidden>${icono('eye')}<span>Ver maqueta</span></button>
    <dialog class="dialogo conf-dialogo" aria-labelledby="conf-dialogo-titulo">
      <div class="dialogo-cabeza">
        <h2 id="conf-dialogo-titulo">Su maqueta</h2>
        <button class="btn-icono" type="button" data-cerrar aria-label="Cerrar">${icono('x')}</button>
      </div>
      <div class="dialogo-cuerpo"></div>
    </dialog>
  </div>`
}
