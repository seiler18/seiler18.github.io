import { conFicha } from '../data/proyectos.js'
import { site } from '../data/site.js'
import { BASE_IMG } from '../componentes/proyectos.js'
import { marco } from '../nucleo/armazon.js'
import { datosMigas } from '../nucleo/documento.js'
import { datosDeFicha, fichaDeProyecto } from '../nucleo/ficha.js'

/* ============================================================
   PÁGINA DE UN PROYECTO — /proyectos/<slug>/

   Todo sale de `ficha` en src/data/proyectos.js.
   ============================================================ */

const conImagen = p => ({ ...p, href: `/proyectos/${p.slug}/`, imagen: { base: `${BASE_IMG}${p.slug}`, alt: p.alt } })

export const paginasDeProyecto = conFicha.map(conImagen).map((p, i, todos) => ({
  ruta: p.href,
  titulo: `${p.ficha.titulo} | Jesús Seiler`,
  descripcion: p.ficha.descripcion,
  tipo: 'article',
  imagen: { src: `${BASE_IMG}${p.slug}-og.jpg`, alt: p.alt, tarjeta: { nombre: p.nombre, titular: p.titular, foto: `${p.imagen.base}-1600.webp` } },
  datos: [datosDeFicha(site, p.href, p), datosMigas(site, [['Inicio', '/'], ['Proyectos', '/proyectos/'], [p.nombre, p.href]])],
  cuerpo: () =>
    marco(
      site,
      fichaDeProyecto({
        ...p,
        pasos: [{ nombre: 'Inicio', href: '/' }, { nombre: 'Proyectos', href: '/proyectos/' }],
        siguiente: todos[(i + 1) % todos.length],
      }),
      { actual: 'proyectos' },
    ),
}))
