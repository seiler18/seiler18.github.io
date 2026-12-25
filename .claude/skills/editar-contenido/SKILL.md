---
name: editar-contenido
description: Cambiar textos, datos, tarjetas, imágenes o datos de contacto del sitio. Úsala cuando el usuario diga "cambia este texto", "corrige el teléfono", "añade un servicio", "quita esta tarjeta" o aporte contenido nuevo para una sección que ya existe.
---

# Editar el contenido

Casi todo es **un archivo de `src/data/`**. En `src/componentes/` se toca cómo se
ve, no lo que dice.

| Lo que quieren cambiar | Archivo de `src/data/` |
|---|---|
| Menú, pie, redes, imagen al compartir | `site.js` |
| Portada: titular, bajada, botones | `portada.js` |
| Un año del puente | `trayectoria.js` |
| «En qué trabajo» | `trabajo.js` |
| Un proyecto y su ficha | `proyectos.js` |
| Motivos, horas y anticipación de la agenda | `agenda.js` |
| Contacto | `contacto.js` |
| Política de privacidad (la de los tres sitios) | `privacidad.js` |
| Rubros, estilos y paletas del configurador | `configurador.js` |

Si no encuentras un texto: `grep -rn "el texto" src/`.

## Al escribir

- **La skill `pulido-web` manda en los textos.** Lo que más pesa: una frase se
  queda solo si cambia lo que alguien hace o entiende.
- **La bajada es una línea**, y si el título ya lo dijo, no va.
- **Fichas de la misma rejilla, de largo parecido.**
- **Ningún dato inventado.** Si falta una cifra o una fecha, se pregunta o se
  deja fuera.
- **Los iconos** se nombran como en `src/nucleo/iconos.js`. Uno nuevo se agrega
  en el hub y se lleva con `npm run nucleo`.
- **El correo y el teléfono** se repiten en `src/data/` y en los otros dos sitios:
  `grep -rn` en los tres antes de cambiarlos. En el currículum, además,
  `npm run pdf`.

## Lo que tiene truco

- **Al empezar un año**, `trayectoria.js` lleva una fila nueva: el puente gana
  un tramo solo.
- **Un proyecto** va en dos listas (esta y la del currículum) y sus cifras se
  comprueban en su repositorio. Al hacerlo se actualiza `medido`. Con ficha,
  necesita sus tres capturas (skill `optimizar-imagenes`) y su imagen para
  compartir, que hace `npm run redes`; después, `npm run build`.
- **Un motivo de la agenda** (`iso`, `web`, `empleo`) lo enlazan los otros dos
  sitios con `?motivo=`: su `id` no cambia.
- **Los feriados** se calculan en `src/agenda/feriados.js`; no hay una lista que
  actualizar cada año, salvo que cambie la ley.
- **Si un formulario pide un dato nuevo**, cambia también la política de
  privacidad.

## Comprobar

```bash
npm run check
npm run dev
```

Si cambió la portada, `npm run redes -- --todas`: la imagen para compartir lleva
el titular.
