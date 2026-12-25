/* ============================================================
   DOM — crear nodos sin escribir HTML (núcleo común: ver tokens.css)

   La política de seguridad prohíbe `innerHTML` (Trusted Types): un dato con
   etiquetas dentro nunca se interpreta, porque entra como texto.
   ============================================================ */

/** h('label', { class: 'dia', for: 'x' }, 'texto', otroNodo) */
export function h(etiqueta, atributos = {}, ...hijos) {
  const nodo = document.createElement(etiqueta)
  for (const [k, v] of Object.entries(atributos)) {
    if (v === false || v == null) continue
    nodo.setAttribute(k, v === true ? '' : v)
  }
  nodo.append(...hijos.flat().filter(x => x != null))
  return nodo
}
