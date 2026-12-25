---
name: agregar-seccion
description: Crear una sección nueva en la portada o una página nueva del sitio, integrada con el menú, las diapositivas y el sitemap, o quitar una existente. Úsala cuando el usuario pida "agregar una sección", "una parte nueva a la página", "poner un apartado de X", una página nueva, mover contenido a su propio bloque, o quitar una sección que ya no aplica.
---

# Agregar (o quitar) una sección o una página

Las piezas y las reglas están en `src/nucleo/LEEME.md`. Léelo antes de escribir
la primera línea: casi todo lo que hace falta ya existe.

## Una sección de la portada

1. **Datos** en `src/data/<seccion>.js`: rótulo, título, bajada y lo suyo.
2. **Componente** en `src/componentes/<seccion>.js`, una función que devuelve
   texto. Copia la forma de `src/componentes/trabajo.js`:

   ```js
   export const renderX = () =>
     seccion({
       id: 'x',            // va en la URL: sin tildes, y una vez publicado no cambia
       nombre: 'Nombre',   // el que muestra la regla de las diapositivas
       rotulo: datos.rotulo,
       titulo: datos.titulo,
       bajada: datos.bajada, // una línea, y solo si agrega algo
       contenido: `<ul class="xs">${datos.lista.map(ficha).join('')}</ul>`,
     })
   ```

3. **Estilos** en `src/estilos/<seccion>.css`, importado desde
   `src/estilos/index.css`. Solo variables de `tokens.css`: el `check` rechaza
   un color, un tamaño de letra o una duración escritos a mano.
4. **Lugar**: súmala a la lista de `escenario([…])` en `src/paginas/index.js`,
   en la posición que tendrá.
5. **Menú**: `{ id, largo, corto, icono }` en `site.menu` (`src/data/site.js`).
   `corto` va en la barra del celular: una palabra, y seis entradas como mucho.
   Si no va en el menú, pásale `menu: 'otra'` a `seccion()` para decir cuál se
   marca mientras se lee.
6. **Conducta**, solo si la necesita: `src/cliente/<seccion>.js`, y en
   `src/main.js` una línea `si('[data-x]', …)` para cargarla únicamente donde
   está ese bloque.

**Tiene que caber.** Desde 992 px cada sección es una diapositiva: a 1440 × 900
debería entrar entera. Si es más alta se baja dentro de ella y la regla muestra
una flecha, pero lo que queda abajo se ve menos.

## Una página

Un objeto más en `paginas` (`src/paginas/index.js`, con `marco(site, …)`). Los campos están al principio de
`src/nucleo/documento.js`; de ejemplo, `src/paginas/sueltas.js`.

```js
{
  ruta: '/x/',
  titulo: 'Hasta 68 caracteres',
  descripcion: 'Entre 70 y 165 caracteres, con lo que se encuentra ahí.',
  datos: [datosMigas(site, [['Inicio', '/'], ['X', '/x/']])], // la ruta, para buscadores
  cuerpo: () => marco(site, `${cabezaDeHoja(site, { pasos: [{ nombre: 'X' }], titulo, bajada })}…`, { actual: 'proyectos' }),
}
```

`cabezaDeHoja` (de `nucleo/armazon.js`) pone «Inicio» sola; `datosMigas` (de
`nucleo/documento.js`), no.

El HTML, el sitemap, el canonical y los metadatos salen solos.

## Quitar

Fuera de la lista de `escenario`, de `site.menu`, su componente, sus datos, su
hoja de estilos y su `@import`; y, si tenía conducta, su archivo de `src/cliente/`
y su línea de `src/main.js`. Antes, mira quién la enlaza, aquí y en los otros
dos sitios:

```bash
grep -rn "#el-id" src/ ../seiler18.github.io/src ../sistemas-gestion/src ../Curriculo/src
```

Las direcciones y los ids de la lista de `CLAUDE.md` no se quitan: hay PDF y
correos que ya los enlazan.

## Comprobar

```bash
npm run build && npm run preview
```

Míralo a 390 y a 1440 px, en claro y en oscuro, sin JavaScript y con movimiento
reducido. Después, la skill `revisar-acabado`, y el hito.
