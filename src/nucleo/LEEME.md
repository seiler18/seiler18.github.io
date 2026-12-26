# El núcleo común

Esta carpeta es **la misma en los tres sitios**: el hub
(`seiler18.github.io`), `sistemas-gestion` y `Curriculo`. El original es el
del hub: se cambia ahí y `npm run nucleo` lo lleva a los otros dos. En las
copias, `npm run check` compara cada archivo con `huella.json` y falla si
alguien las editó.

Viajan juntos: `src/nucleo/`, `public/arranque.js`, `public/favicon.ico`,
`public/fuentes/`, `public/assets/img/marca/` y
`scripts/{verificar,redes,navegador,avisar}.js`.

## La idea

Jesús es ingeniero civil: los tres sitios son partes de **la misma obra**. El
hub es un puente con un tramo por año, el ISO es la planta (lo que comparten
seis normas) y el currículum es un camino que sube (la trayectoria). De ahí el
azul de cianotipo en la portada y el pie, el papel en medio y las líneas finas.

**La idea se ve en los dibujos, no se rotula.** Jesús quitó el 2026-12-25 el
cajetín del pie («Lámina 1 de 3», «Obra», «Revisión»), las cotas y las
leyendas: un dato que solo entiende quien proyecta es ruido. Su nombre va una
vez arriba y otra en el derecho de autor.

## Cómo se arma una página

`src/paginas/index.js` exporta `paginas` y `site`. Por cada página,
`paginas-vite.js` escribe un HTML completo: el contenido llega sin JavaScript.
Agregar una página es agregar un objeto a esa lista (los campos, al principio
de `documento.js`); el sitemap, el canonical, los metadatos y los datos
estructurados salen solos.

`index.html` es la cáscara de todas y es idéntico en los tres sitios.

- **La base va escrita.** En el HTML de un componente toda ruta propia empieza
  por `${site.base}`. En CSS, `url('/fuentes/…')` la recibe sola.
- **Los componentes son funciones que devuelven texto** y corren en Node. No
  tocan el DOM: la conducta va en `src/cliente/` y la carga `src/main.js` solo
  si la página tiene ese bloque.

## Piezas

| Archivo | Qué da |
|---|---|
| `html.js` | `seccion`, `encabezado`, `titular`, `boton`, `enlace`, `icono`, `captura`, `escapar` |
| `armazon.js` | cabecera, pie, `marco`, `escenario`, migas y cabeza de las páginas interiores |
| `documento.js` | cabeza del HTML, política de seguridad, datos estructurados |
| `persona.js` | quién es Jesús, para un buscador: `persona()` en la portada, `autoria` en lo demás |
| `ficha.js` · `ficha.css` | la página de un proyecto (hub y currículum) |
| `formulario.js` · `correo.js` | envío por FormSubmit o WhatsApp, declarado en el HTML |
| `escenario.js` | las secciones de en medio como diapositivas, desde 992 px |
| `revelar.js` | entradas: `data-anim`, `data-titular`, `data-dibujo` |
| `trazo.js` · `camion.js` · `dibujo.css` | dibujos a línea |
| `idioma.js` | `t({ es, en })` |
| `dom.js` | `h()`, para crear nodos en el navegador |
| `hoy.js` | la fecha de hoy en Chile |
| `estilos.js` | `conEstilos()`: Safari no espera la hoja para ejecutar el JavaScript, y aquí se mide |
| `tokens.css` | color, letra, medidas y tiempos |
| `piezas.css` | botones, fichas, rejillas, formularios, diálogos |
| `impresion.css` | en papel: todas las secciones, siempre en claro |

Los iconos están en `iconos.js` (Lucide y Simple Icons) y cada página lleva
solo los que nombra.

`public/favicon.ico` es `favicon.svg` a 16, 32 y 48 px sobre fondo blanco: es el
que toman Google y YouTube, y en un fondo oscuro el azul sin fondo no se ve. Si
cambia el logo, se rehace. Google guarda un icono por dominio, el del hub.

`public/assets/img/marca/isotipo.svg` no lo usa ninguna página: lo enlaza por su
dirección el README del perfil de GitHub.

## Formularios

Un formulario nuevo no necesita código (el ejemplo, en `formulario.js`):

- `envioDirecto(correo)` y `camposOcultos(asunto)`, de `html.js`, dan el envío
  sin JavaScript.
- Cada campo lleva `name`, `data-campo` (cómo sale en el correo) y `data-falta`
  (qué decir si falta).
- Las `{llaves}` de `data-asunto` y `data-hecho` son el `name` de un campo.

## Reglas

1. **Color, tamaño de letra y duración salen de `tokens.css`.** Un literal en
   otra hoja no pasa el `check`.
2. **Nada de `innerHTML` en el navegador.** La política (Trusted Types) lo
   bloquea: se clona un `<template>` o se usa `h()`.
3. **Nada de terceros.** Los tres sitios comparten dominio, y con él
   almacenamiento, con FinanzasMaker: un script ajeno en cualquier página
   podría leer su sesión. Lo único externo es `formsubmit.co`, y la PokéAPI en
   un ejercicio del currículum (`pokemon.html`). La excepción es el Traductor de
   Google, que vive en su propia página (`/Curriculo/traducir/`) con sus permisos
   en `origenes` de esa página, para no abrir las demás. Un servicio nuevo se
   declara igual, y en `/privacidad/`, y se comprueba en el navegador.
4. **Todo se ve sin JavaScript** y con `prefers-reduced-motion` nada se mueve.
   Los estados iniciales de una animación cuelgan de `.con-js`.
5. **`:hover` dentro de `@media (hover: hover)`**; lo que responde al dedo es
   `:active`.
6. **44 px** para lo pulsable en táctil y **16 px** en los campos: con menos,
   Safari de iOS hace zoom.
7. **Se anima `transform` y `opacity`.**
8. **La letra `Rotulo` no pinta cifras**: su 1 es una raya y su 0 una O, y
   «9001» se leía «9OOI».
9. **Rejillas, no carruseles.** El escenario pasa secciones enteras; dentro de
   cada una, todo a la vista.
10. **Dos idiomas** (hoy, solo el currículum): `{ es, en }` uno al lado del
    otro. Si falta uno, el `check` falla. Para un arreglo por idioma, `t()` no
    sirve: `x[idiomaActual()]`.

## Comandos

```bash
npm run dev       # con recarga
npm run check     # compone todas las páginas en Node y las revisa
npm run build     # check + construcción + revisión de lo construido
npm run preview   # sirve dist/, con las rutas de producción
npm run redes     # construye y hace las imágenes para compartir que falten (-- --todas las rehace)
npm run nucleo    # solo en el hub: lleva el núcleo a los otros dos
```

El `check` revisa título (hasta 68 caracteres), descripción (70 a 165), un
`h1`, niveles de título seguidos, ids sin repetir, enlaces y anclas que
existan, imágenes con `alt` y medidas, peso de imágenes (260 KB), de JS (40 KB)
y de CSS (24 KB), literales de estilo y credenciales. `dev` no aplica la
política de seguridad: lo que la toque se prueba con `build` y `preview`.
