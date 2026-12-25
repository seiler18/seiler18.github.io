import { renderConfigurador } from '../componentes/configurador.js'
import { site } from '../data/site.js'
import { marco } from '../nucleo/armazon.js'

export const paginaConfigurador = {
  ruta: '/configurador/',
  titulo: 'Configurador de sitios web | Jesús Seiler',
  descripcion: 'Arme su sitio web en cinco pasos: estructura, color, letra y secciones, con maqueta en vivo. Envíe el briefing y reciba un precio cerrado.',
  cuerpo: () => marco(site, renderConfigurador()),
}
