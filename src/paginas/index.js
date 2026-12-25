/* ============================================================
   LAS PÁGINAS DEL SITIO

   Una página nueva es un objeto más en esta lista: el complemento de Vite la
   escribe, la mete en el sitemap y le pone sus metadatos.
   ============================================================ */

import { site } from '../data/site.js'
import { renderAgenda } from '../componentes/agenda.js'
import { renderContacto } from '../componentes/contacto.js'
import { renderPortada } from '../componentes/portada.js'
import { renderProyectos } from '../componentes/proyectos.js'
import { renderTrabajo } from '../componentes/trabajo.js'
import { escenario, marco } from '../nucleo/armazon.js'
import { autoria, persona } from '../nucleo/persona.js'
import { paginasDeProyecto } from './proyecto.js'
import { pagina404, paginaPrivacidad, paginaProyectos } from './sueltas.js'
import { paginaConfigurador } from './configurador.js'

export { site }

const inicio = {
  ruta: '/',
  titulo: 'Jesús Seiler | Sistemas de gestión ISO, software y sitios web',
  descripcion: 'Auditor interno en seis normas ISO y desarrollador en Puerto Montt, Chile. Sistemas de gestión, software propio y sitios web. Primera conversación sin costo.',
  datos: [
    { '@type': 'WebSite', '@id': `${site.url}#sitio`, name: site.nombre, url: site.url, inLanguage: 'es-CL', publisher: { '@id': autoria['@id'] } },
    { '@type': 'ProfilePage', '@id': `${site.url}#perfil`, url: site.url, mainEntity: persona() },
  ],
  cuerpo: () =>
    marco(site, `${renderPortada()}${escenario([renderTrabajo(), renderProyectos(), renderAgenda(), renderContacto()])}`, { actual: 'inicio' }),
}

export const paginas = [inicio, paginaProyectos, ...paginasDeProyecto, paginaConfigurador, paginaPrivacidad, pagina404]
