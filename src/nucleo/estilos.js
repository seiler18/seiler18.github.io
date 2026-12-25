/* ============================================================
   ESPERAR LA HOJA DE ESTILOS (núcleo común: ver tokens.css)

   Safari ejecuta los módulos aunque la hoja no haya llegado, y casi todo lo que
   arranca aquí mide la página: sin ella, la cabecera quedaba blanca sobre la
   portada azul hasta el primer desplazamiento.
   ============================================================ */

export function conEstilos(arrancar) {
  const hoja = document.querySelector('link[rel="stylesheet"]')
  if (!hoja || hoja.sheet || document.readyState === 'complete') return arrancar()

  const espera = new AbortController()
  const seguir = () => {
    espera.abort()
    arrancar()
  }
  hoja.addEventListener('load', seguir, { signal: espera.signal })
  // El de la ventana llega también si la hoja falló.
  addEventListener('load', seguir, { signal: espera.signal })
}
