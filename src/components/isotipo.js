/* ============================================================
   LOGO DE JESÚS SEILER, versión de la barra

   Es el mismo logo del Curriculo (monograma «JS» cuya S remata en una flecha
   que sube, y el anillo con visto), sin el lema ni los nodos: a 40 px no se
   leen. Es el dibujo de assets/img/marca/favicon.svg, que se copia del
   Curriculo; si allí cambia el logo, cambian los dos.

   Va EN LÍNEA y no como <img> porque una <img> no ve las variables CSS:
   --marca-tinta y --marca-acento (tokens.css) cambian con el botón de tema, y
   con una <img> el azul marino se perdería sobre el fondo oscuro.

   Las clases llevan prefijo `marca-` porque el <style> de un SVG en línea es
   global para toda la página.
   ============================================================ */

export const isotipoMini = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 24 464 464" fill="none" stroke-linecap="round" stroke-linejoin="round" focusable="false">
  <style>
    .marca-t { stroke: var(--marca-tinta); }
    .marca-a { stroke: var(--marca-acento); }
    .marca-tf { fill: var(--marca-tinta); }
  </style>
  <path class="marca-t" stroke-width="34" d="M64 214 H128 M110 214 V336 A42 42 0 0 1 26 336" />
  <path class="marca-t" stroke-width="34" d="M144 366 C154 386 172 396 196 396 C226 396 248 376 248 348 C248 320 228 306 198 296 C168 286 148 274 148 248 C148 222 166 206 194 206 L222 206 L258 168 L282 192 L322 146" />
  <path class="marca-tf marca-t" stroke-width="8" d="M362 98 L352 166 L298 121 Z" />
  <circle class="marca-a" stroke-width="26" cx="370" cy="310" r="86" />
  <path class="marca-a" stroke-width="32" d="M326 308 L358 342 L418 272" />
</svg>`
