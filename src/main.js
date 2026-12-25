/* Arranque del navegador. El HTML ya viene hecho: aquí solo va la conducta, y
   lo que usa una sola página se carga cuando esa página lo tiene. */

import { initEscenario } from './nucleo/escenario.js'
import { conEstilos } from './nucleo/estilos.js'
import { initNavegacion } from './nucleo/navegacion.js'
import { initRevelar } from './nucleo/revelar.js'
import { initTema } from './nucleo/tema.js'

conEstilos(() => {
  initTema()
  initEscenario()
  initNavegacion()
  initRevelar()
  document.documentElement.dataset.listo = '' // public/arranque.js lo espera

  const si = (selector, cargar) => document.querySelector(selector) && cargar()
  si('[data-puente]', () => import('./cliente/puente.js').then(m => m.initPuente()))
  si('[data-obras]', () => import('./cliente/proyectos.js').then(m => m.initProyectos()))
  si('#formAgenda', () => import('./cliente/agenda.js').then(m => m.initAgenda()))
  si('form[data-formulario]', () => import('./nucleo/formulario.js').then(m => m.initFormularios()))
  si('[data-configurador]', () => import('./cliente/configurador.js').then(m => m.initConfigurador()))
})
