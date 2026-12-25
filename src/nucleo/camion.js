/* ============================================================
   EL CAMIÓN — recorre el puente del hub y el perfil del currículum
   (núcleo común: ver tokens.css)

   Apoyado en el origen: las ruedas tocan y = 0 y avanza hacia +x. Mide 72 de
   largo por 33 de alto antes de escalar. En la caja lleva las letras JS.
   ============================================================ */

export const camion = escala => `
  <g transform="scale(${escala})">
    <path class="camion-cuerpo" d="M-37-9v-24h45v24zM10-9v-19h13l9 10v9z"/>
    <path class="camion-vidrio" d="M14-19v-5h7l5 5z"/>
    <path class="camion-js" d="M-23-26v9a4 4 0 0 1-8 0M-10-25q-3-2-6-1-3 2 0 4l3 1q4 2 1 5-4 2-8-1"/>
    <g class="rueda" transform="translate(-22 -6)"><g><circle r="6"/><path d="M-6 0H6M0-6V6"/></g></g>
    <g class="rueda" transform="translate(21 -6)"><g><circle r="6"/><path d="M-6 0H6M0-6V6"/></g></g>
  </g>`
