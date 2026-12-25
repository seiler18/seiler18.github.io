/* Corre ANTES de pintar: script clásico y bloqueante en el <head>. En archivo
   aparte porque la política de seguridad no admite scripts en línea.

   1. Aplica el tema guardado: sin esto, quien eligió oscuro ve un destello
      blanco en cada carga. La clave es la de src/nucleo/tema.js. Lo mismo con
      la barra lateral plegada, que solo existe en el currículum.
   2. Pone `con-js`, que esconde lo que va a entrar animado. Si el módulo
      principal no llega (red cortada, bloqueador), a los 4 s lo quita y la
      página se ve entera. */
;(function (raiz) {
  try {
    if (localStorage.getItem('seiler18:tema') === 'oscuro') raiz.dataset.tema = 'oscuro'
    if (localStorage.getItem('seiler18:cv-lateral') === 'oculto') raiz.dataset.lateral = 'oculto'
  } catch (e) {
    /* sin almacenamiento: claro */
  }
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  raiz.classList.add('con-js')
  setTimeout(function () {
    if (!('listo' in raiz.dataset)) raiz.classList.remove('con-js')
  }, 4000)
})(document.documentElement)
