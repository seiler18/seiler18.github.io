/* ============================================================
   BRIEFING — el documento con el que WebMaker levanta el sitio

   Funciones puras. El formato de `componerBriefing` lo leen las skills de
   WebMaker: no se cambian títulos, tablas ni marcadores sin cambiarlas.
   ============================================================ */

import { ARMAZONES, PALETAS, SECCIONES, TIENE, TIPOGRAFIAS } from '../data/configurador.js'

export function slug(nombre) {
  return nombre.trim().toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/** Iniciales de las dos primeras palabras, o las dos primeras letras. Un «&» no es inicial. */
export function monograma(nombre) {
  const palabras = nombre.split(/\s+/).map(p => p.replace(/^[^\p{L}\p{N}]+/u, '')).filter(Boolean)
  if (!palabras.length) return 'SU'
  if (palabras.length === 1) return palabras[0].slice(0, 2).toUpperCase()
  return (palabras[0][0] + palabras[1][0]).toUpperCase()
}

/* Una barra vertical o un salto de línea romperían la fila de la tabla. */
const celda = v => v.replace(/\s*\n\s*/g, ' ').replace(/\|/g, '\\|')

/* La del visitante, no la de UTC: de noche en Chile salía el día siguiente. */
const dia = f => [f.getFullYear(), f.getMonth() + 1, f.getDate()].map(n => String(n).padStart(2, '0')).join('-')

export function componerBriefing(estado, ahora = new Date()) {
  const p = PALETAS.find(x => x.id === estado.paleta)
  const t = TIPOGRAFIAS.find(x => x.id === estado.tipografia)
  const a = ARMAZONES.find(x => x.id === estado.armazon)
  const escrito = estado.nombre.trim()
  const nombre = escrito || '(sin nombre)'
  const marcar = v => v.trim() || '— no respondido —'

  const secciones = estado.secciones
    .map(id => `| \`${id}\` | ${SECCIONES.find(x => x.id === id)?.label || id} |`)
    .join('\n')

  const tiene = estado.tiene.length
    ? estado.tiene.map(id => `- ${TIENE.find(x => x.id === id)?.label || id}`).join('\n')
    : '- (no respondido)'

  return `# Briefing — ${nombre}

- **Fecha:** ${dia(ahora)}
- **Estado:** borrador — generado por el configurador, sin revisar
- **Fuente:** formulario de https://seiler18.github.io/configurador/

## Qué es esto

${marcar(estado.actividad)}

## Objetivo del sitio

${marcar(estado.objetivo)}

## Público

${marcar(estado.publico)}

## Identidad

| Decisión | Valor |
|---|---|
| **Armazón** | \`${estado.armazon}\` — ${a.nombre} |
| **Paleta** | ${p.nombre} |
| **Tipografía** | ${t.nombre} |

## Secciones

| Id | Sección |
|---|---|
${secciones}

## Marcadores de la plantilla

| Marcador | Valor |
|---|---|
| \`{{NOMBRE}}\` | ${celda(nombre)} |
| \`{{NOMBRE_CORTO}}\` | ${celda(estado.nombre_corto.trim() || nombre)} |
| \`{{MONOGRAMA}}\` | ${/[\p{L}\p{N}]/u.test(escrito) ? monograma(escrito) : '(por definir)'} |
| \`{{LEMA}}\` | ${celda(estado.lema.trim() || '(sin lema)')} |
| \`{{SLUG}}\` | ${slug(escrito) || '(por definir)'} |
| \`{{CORREO}}\` | ${celda(estado.correo_sitio.trim() || '(por definir)')} |
| \`{{WHATSAPP}}\` | ${celda(estado.whatsapp_sitio.trim() || '(sin botón)')} |

## Assets que faltan

Lo que el cliente dice tener:

${tiene}

## Plazo

${marcar(estado.plazo)}

## Notas del cliente

${marcar(estado.extra)}

## Quién lo envió

- **Nombre:** ${marcar(estado.contacto_nombre)}
- **Correo:** ${marcar(estado.contacto_correo)}
- **Teléfono:** ${estado.contacto_tel.trim() || '(no dejó)'}

## Cerrar

**Este briefing NO está aprobado.** Lo rellenó el cliente sin
acompañamiento, así que antes de \`generar-andamiaje\` hay que repasarlo con
él: confirmar el objetivo, cerrar las secciones y comprobar que existe
contenido real para cada una.
`
}
