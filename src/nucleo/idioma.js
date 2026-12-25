/* ============================================================
   IDIOMA de la página que se está armando
   (núcleo común: ver tokens.css)

   Un texto con dos idiomas se escribe { es: '…', en: '…' } en src/data/, uno
   al lado del otro: al cambiar uno se ve el otro. Las páginas se arman de a
   una y sin esperas en medio, así que basta con fijar el idioma antes de
   llamar a `cuerpo()`; pasarlo de función en función ensuciaba todo.
   ============================================================ */

let actual = 'es'

export const fijarIdioma = (idioma = 'es') => {
  actual = idioma
}

export const idiomaActual = () => actual

/** El texto en el idioma de la página. Lo que no tiene idiomas pasa igual. */
export function t(texto) {
  if (texto === null || typeof texto !== 'object') return texto
  if (typeof texto[actual] !== 'string') throw new Error(`Falta el texto en «${actual}»: ${JSON.stringify(texto).slice(0, 120)}`)
  return texto[actual]
}
