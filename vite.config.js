import { defineConfig } from 'vite'
import { paginasEstaticas } from './src/nucleo/paginas-vite.js'

export default defineConfig({
  /* '/' y no '/repo/': este repo sirve la RAÍZ de seiler18.github.io. Con
     '/seiler18.github.io/' el HTML carga y todo lo demás da 404. */
  base: '/',
  plugins: [paginasEstaticas()],
  build: { assetsInlineLimit: 0, modulePreload: { polyfill: false } },
})
