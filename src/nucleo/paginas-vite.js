/* ============================================================
   PÁGINAS ESTÁTICAS — complemento de Vite
   (núcleo común: ver tokens.css)

   Cada página de src/paginas/index.js sale como un HTML completo. Antes el
   contenido lo escribía el navegador dentro de un <div> vacío: un buscador o
   una vista previa que no ejecuta JavaScript no veía nada, y el texto tardaba
   en aparecer lo que tardara el script.

   En `npm run dev` se sirve lo mismo al vuelo, y se recarga al guardar.
   ============================================================ */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

/* Los dos se cargan juntos y a su hora, nunca con un `import` de arriba: Vite
   empaqueta su configuración con todo lo que importa, y quedarían dos copias de
   idioma.js. La página en inglés salía en español. */
const PAGINAS = 'src/paginas/index.js'
const DOCUMENTO = 'src/nucleo/documento.js'

export function paginasEstaticas() {
  let config
  return {
    name: 'paginas-estaticas',

    configResolved(c) {
      config = c
    },

    configureServer(server) {
      return () => {
        server.middlewares.use(async (req, res, next) => {
          if (req.method !== 'GET' || !String(req.headers.accept).includes('text/html')) return next()
          try {
            const pedida = decodeURIComponent(new URL(req.originalUrl, 'http://local').pathname)
            const ruta = `/${pedida.slice(config.base.length)}`.replace(/\/index\.html$/, '/')
            const { paginas, site } = await server.ssrLoadModule(`/${PAGINAS}`)
            const { componer } = await server.ssrLoadModule(`/${DOCUMENTO}`)
            const suelta = join(config.publicDir, ruta, 'index.html')
            const pagina = paginas.find(p => p.ruta === ruta)
            if (!pagina && existsSync(suelta)) {
              res.setHeader('Content-Type', 'text/html; charset=utf-8')
              return res.end(readFileSync(suelta))
            }
            const cascara = await server.transformIndexHtml(req.originalUrl, readFileSync(join(config.root, 'index.html'), 'utf8'))
            res.statusCode = pagina ? 200 : 404
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.end(componer(cascara, pagina || paginas.find(p => p.ruta === '/404.html'), site, false))
          } catch (error) {
            server.ssrFixStacktrace(error)
            next(error)
          }
        })
      }
    },

    // Los datos y las páginas no están en el grafo del navegador: sin esto,
    // guardar un texto no se vería hasta recargar a mano.
    handleHotUpdate({ file, server }) {
      if (/\/src\/.*\.js$/.test(file)) server.ws.send({ type: 'full-reload' })
    },

    async closeBundle() {
      if (config.command !== 'build') return
      const dist = join(config.root, config.build.outDir)
      const cargar = modulo => import(pathToFileURL(join(config.root, modulo)).href)
      const { paginas, site } = await cargar(PAGINAS)
      const { componer, sitemap } = await cargar(DOCUMENTO)
      const cascara = readFileSync(join(dist, 'index.html'), 'utf8')
      const escribir = (ruta, texto) => {
        const destino = join(dist, ruta)
        mkdirSync(dirname(destino), { recursive: true })
        writeFileSync(destino, texto)
      }
      for (const pagina of paginas) {
        const archivo = pagina.ruta.endsWith('/') ? `${pagina.ruta}index.html` : pagina.ruta
        escribir(archivo, componer(cascara, pagina, site, true))
      }
      escribir('sitemap.xml', sitemap([...paginas, ...(site.paginasSueltas || [])], site))
      for (const [ruta, texto] of Object.entries(site.archivos || {})) escribir(ruta, texto)
      console.log(`✓ ${paginas.length} páginas escritas`)
    },
  }
}
