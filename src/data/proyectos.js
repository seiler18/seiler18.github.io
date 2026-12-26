/* ============================================================
   PROYECTOS PUBLICADOS

   Solo entra lo que está EN PRODUCCIÓN y responde: un enlace roto aquí cuenta
   lo contrario de lo que pretende la sección. Renginys queda fuera hasta que
   se despliegue.

   Cada fila es una línea de la lista de la portada. Las que tienen `ficha`
   tienen además página propia en /proyectos/<slug>/. Las cifras se comprueban
   en el repositorio de cada proyecto antes de cambiarlas; `medido` dice cuándo.

   Los sitios de clientes no llevan captura ni ficha: se enlazan y se dibujan
   como maqueta. La tienda de VentasMaker no se nombra, y sus capturas usan
   datos inventados.

   `imagen: true` = existen assets/img/proyectos/<slug>-480/-960/-1600.webp
   `soloHub: true` = no va en el currículum, cuyo `check` compara las dos listas
   ============================================================ */

export const medido = '2026-12-25'

export const proyectos = [
  {
    slug: 'seregenera',
    nombre: 'Seregenera',
    icono: 'leaf',
    titular: 'Marketplace de turismo regenerativo en Colombia',
    resumen: 'Hoteles y operadores turísticos compran o cotizan productos, servicios y experiencias de proveedores locales en un solo pedido.',
    imagen: true,
    alt: 'Portada de Seregenera con su buscador de productos y experiencias',
    claves: ['Next.js', 'MariaDB', 'TypeScript'],
    ficha: {
      titulo: 'Seregenera: marketplace de turismo regenerativo',
      descripcion: 'Cómo está hecho Seregenera, marketplace colombiano de turismo regenerativo: catálogo, carrito de varios proveedores, panel y decisiones técnicas.',
      tipo: 'WebApplication',
      sistema: 'Web',
      enlaces: [
        { label: 'Ver el sitio', href: 'https://seregenera.com/', icono: 'external-link' },
        { label: 'Ver el catálogo', href: 'https://seregenera.com/catalogo', icono: 'store', tipo: 'linea' },
      ],
      datos: [
        ['Estado', 'En producción, v0.44.0'],
        ['Desde', 'Agosto de 2026'],
        ['Mi parte', 'Todo el desarrollo. Es un proyecto con un socio'],
        ['Código', 'Privado'],
      ],
      problema:
        'Un hotel que quiere operar de forma sostenible le compra a muchos proveedores pequeños, y un taller pequeño rara vez puede pagar una certificación. Seregenera los reúne y ordena su visibilidad por entregas cumplidas y prácticas, además de sellos.',
      funciones: [
        ['Catálogo con filtros que se comparten', 'Categoría, departamento, precio, nivel y certificación. Cada combinación queda en una dirección que se puede enviar.'],
        ['Un pedido, varios proveedores', 'El carrito reúne ofertas de distintas empresas, con envío y guía de despacho a la vista.'],
        ['Panel para cada proveedor', 'Administra sus ofertas, fotos y despachos, responde sus reseñas y ve qué pagos vienen en camino.'],
        ['Niveles y reseñas', 'Los proveedores suben de Semilla a Raíz y a Bosque con su actividad. Solo califica quien recibió la compra.'],
        ['Destinos y guías', 'Una página por departamento con lo que se vende ahí, y guías de viaje con la fuente oficial de cada dato.'],
      ],
      decisiones: [
        ['Cambiar de base sin reescribir páginas', 'Al pasar de Supabase a MariaDB construí una capa compatible que aplica las reglas de acceso por fila en cada consulta. Evitó reescribir cerca de 170 consultas.'],
        ['Stock y pedidos sin duplicados', 'El stock se descuenta en la misma transacción de la compra y cada cesta lleva una llave de idempotencia: la última unidad no se vende dos veces.'],
        ['Cada venta se liquida una vez', 'El identificador del ítem vendido es la llave primaria de su liquidación. La base impide pagarle dos veces lo mismo a un proveedor.'],
        ['Páginas públicas sin pantalla de carga', 'Quien llega sin JavaScript, y varios buscadores, recibían el esqueleto en lugar del contenido. Ahora la página llega completa y una barra muestra la espera.'],
      ],
      cifras: [
        ['321', 'pruebas unitarias de reglas del negocio'],
        ['141', 'pruebas contra una base MariaDB'],
        ['102', 'versiones etiquetadas'],
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'MariaDB', 'Kysely', 'Zod', 'Vitest', 'GitHub Actions', 'Hostinger'],
    },
  },
  {
    slug: 'finanzasmaker',
    nombre: 'FinanzasMaker',
    icono: 'wallet',
    titular: 'Gastos e ingresos leídos de los avisos del banco',
    resumen: 'Registra gastos, ingresos e inversiones desde las notificaciones de los bancos, sin pedir claves. Tiene página web y app Android.',
    imagen: true,
    alt: 'Resumen del mes en FinanzasMaker con ingresos, gastos y ahorro de ejemplo',
    claves: ['Kotlin', 'Supabase', 'PostgreSQL'],
    ficha: {
      titulo: 'FinanzasMaker: gastos desde los avisos del banco',
      descripcion: 'App web y Android que registra gastos, ingresos e inversiones desde los avisos de los bancos chilenos, sin pedir claves. Demo con datos inventados.',
      tipo: 'FinanceApplication',
      sistema: 'Web, Android',
      enlaces: [
        { label: 'Probar la demo', href: 'https://seiler18.github.io/FinanzasMaker/?demo', icono: 'external-link' },
        { label: 'Ver inversiones', href: 'https://seiler18.github.io/FinanzasMaker/inversiones/', icono: 'trending-up', tipo: 'linea' },
      ],
      datos: [
        ['Estado', 'En uso, app Android v0.11.0'],
        ['Desde', 'Septiembre de 2026'],
        ['Código', 'Privado'],
      ],
      problema:
        'Quería ver mis finanzas sin anotar cada compra ni entregarle la clave del banco a un tercero. Los agregadores que revisé entran al portal con RUT y clave.',
      funciones: [
        ['Movimientos desde los avisos', 'La app envía las notificaciones de los bancos y el servidor las convierte en movimientos con categoría. Lo dudoso queda en «Por revisar».'],
        ['Cartolas en PDF', 'Se leen en el navegador. La página compara la suma con los totales que declara la cartola y marca lo que falta.'],
        ['Resumen por período', 'Ingresos, gastos y ahorro por día, mes o año, con presupuesto por categoría, tarjetas y cuotas.'],
        ['Cartera de inversiones', 'Costo promedio, resultado realizado y no realizado, y dividendos.'],
        ['App Android propia', 'Kotlin y Compose, con ingreso de Google. Sin red, los avisos esperan en una cola.'],
      ],
      decisiones: [
        ['Avisos en vez de entrar al banco', 'Automatizar el ingreso rompe los términos de uso, choca con la segunda clave y obliga a guardar la primera. La notificación ya trae el dato.'],
        ['Los duplicados se resuelven en la base', 'Una compra puede llegar por la app del banco, por Google Wallet y por correo. La base asocia los tres avisos a un solo movimiento.'],
        ['Dos cálculos, los mismos casos de prueba', 'La app calcula en Kotlin lo que la página calcula en JavaScript. Las pruebas de ambos lados repiten los casos y avisan si las cifras se separan.'],
      ],
      cifras: [
        ['287', 'pruebas en la web'],
        ['93', 'pruebas unitarias en Android'],
        ['12', 'versiones publicadas de la app'],
      ],
      stack: ['JavaScript', 'Vite', 'Kotlin', 'Jetpack Compose', 'Supabase', 'PostgreSQL', 'Google Apps Script', 'pdf.js', 'GitHub Actions'],
    },
  },
  {
    slug: 'videomaker',
    nombre: 'VideoMaker',
    icono: 'clapperboard',
    titular: 'Editor de video con voz clonada y subtítulos',
    resumen: 'Línea de tiempo, voz clonada, subtítulos palabra por palabra y escenas 3D. Exporta para TikTok, Reels, Shorts y YouTube.',
    imagen: true,
    alt: 'Editor de VideoMaker con la vista previa y la línea de tiempo',
    claves: ['React', 'Python', 'Remotion'],
    ficha: {
      titulo: 'VideoMaker: editor de video con voz clonada',
      descripcion: 'Editor de video propio con voz clonada, subtítulos palabra por palabra y 3D, con exportación para TikTok, Reels, Shorts y YouTube. Demo en el navegador.',
      tipo: 'MultimediaApplication',
      sistema: 'Web, Windows, Android',
      enlaces: [
        { label: 'Probar el editor', href: 'https://seiler18.github.io/VideoMaker/demo/', icono: 'external-link' },
        { label: 'Ver la página', href: 'https://seiler18.github.io/VideoMaker/', icono: 'globe', tipo: 'linea' },
      ],
      datos: [
        ['Estado', 'Demo pública, v0.7.0'],
        ['Desde', 'Diciembre de 2026'],
        ['Licencia', 'AGPL-3.0 o comercial'],
        ['Código', 'Privado'],
      ],
      problema:
        'Hacía mis videos repartidos entre herramientas ajenas y scripts sueltos, con la voz por un lado y la composición por otro. Construí un solo editor para clases, videos promocionales y gameplay.',
      funciones: [
        ['Locución con voz clonada', 'A partir de una grabación, locuta un guion. El cálculo corre en el computador, sin subir la voz a ningún servicio.'],
        ['Subtítulos palabra por palabra', 'Whisper transcribe y marca el tiempo de cada palabra. Se descargan en SRT o VTT.'],
        ['Edición por el texto', 'Se tachan palabras o pausas en la transcripción y el clip se corta. Un botón marca las muletillas.'],
        ['Exportación por red social', 'Seis destinos con formato, zona segura y sonoridad propios.'],
        ['Edición con un agente', 'Cada proyecto es un JSON. Un servidor MCP permite que Claude lo lea, lo modifique y lo exporte.'],
      ],
      decisiones: [
        ['Voz y transcripción en 4 GB', 'Cargué el modelo de voz en bf16 para que cupiera junto a Whisper en la GPU. Bajó de unos 11 a menos de 3 segundos de cómputo por segundo de audio.'],
        ['Una sola composición', 'La vista previa y la exportación usan la misma composición en Remotion, calculada desde el número de cuadro. Lo que se ve al editar es lo que sale.'],
        ['Guardado que detecta choques', 'La aplicación y el agente editan el mismo archivo. El motor rechaza un guardado hecho sobre una versión antigua.'],
        ['Reglas escritas una vez', 'La aplicación y el servidor MCP importan la misma lógica en TypeScript, y las constantes viven en un JSON que también lee Python.'],
      ],
      cifras: [
        ['745', 'pruebas del motor en Python'],
        ['42', 'herramientas MCP para editar proyectos'],
        ['6', 'destinos de exportación'],
      ],
      stack: ['React 19', 'TypeScript', 'Vite 8', 'Remotion 4', 'three.js', 'Python 3.12', 'FastAPI', 'Chatterbox', 'Whisper', 'ffmpeg', 'MCP', 'Capacitor'],
    },
  },
  {
    slug: 'musicmaker',
    nombre: 'MusicMaker',
    icono: 'music',
    titular: 'Estudio de música en el navegador',
    resumen: 'Patrones, piano roll, batería, sintetizadores y mezclador con efectos. El tema se descarga en WAV sin instalar nada.',
    imagen: true,
    alt: 'Lista de reproducción de MusicMaker con pistas de batería, piano, bajo y melodía',
    claves: ['Web Audio', 'React', 'Python'],
    ficha: {
      titulo: 'MusicMaker: estudio de música en el navegador',
      descripcion: 'Estudio de música en el navegador con patrones, piano roll, batería, sintetizadores y mezclador. La demo descarga el tema en WAV.',
      tipo: 'MultimediaApplication',
      sistema: 'Web, Windows',
      enlaces: [
        { label: 'Probar el estudio', href: 'https://seiler18.github.io/MusicMaker/demo/', icono: 'external-link' },
        { label: 'Ver la página', href: 'https://seiler18.github.io/MusicMaker/', icono: 'globe', tipo: 'linea' },
      ],
      datos: [
        ['Estado', 'Demo pública'],
        ['Desde', 'Diciembre de 2026'],
        ['Licencia', 'AGPL-3.0 o comercial'],
        ['Código', 'Privado'],
      ],
      problema:
        'Quería música propia para mis videos, sin depender de pistas con licencia de terceros, y grabar, editar y afinar la voz en el mismo lugar.',
      funciones: [
        ['Patrones y piano roll', 'La batería se arma por pasos y las melodías en el piano roll, con escala, acordes y cuantización.'],
        ['Sonidos hechos con código', 'Tres kits de batería y nueve sintetizadores sobre Web Audio, sin muestras de terceros.'],
        ['Mezclador con siete efectos', 'Ecualizador, compresor, reverb, delay, distorsión, filtro y chorus, por pista.'],
        ['Voz y audio', 'Graba con el micrófono, recorta y aplica fundidos. La app de escritorio quita el ruido y afina la voz a la escala del tema.'],
        ['Composición con un agente', 'Un servidor MCP permite que Claude cree, modifique y exporte los temas.'],
      ],
      decisiones: [
        ['Un solo motor de sonido', 'Escuchar y exportar arman el mismo grafo de Web Audio, con el ruido generado desde una semilla. Así no hay dos sintetizadores que suenen distinto.'],
        ['Afinar audios largos por trozos', 'Analizar la voz ocupa cerca de 1 GB por cada 20 minutos. Se sintetiza por trozos cortados en los silencios, con la corrección calculada sobre la curva completa.'],
        ['Licencias antes que dependencias', 'Descarté Rubber Band por ser GPL y MusicGen porque sus pesos no permiten uso comercial.'],
      ],
      cifras: [
        ['354', 'pruebas automáticas'],
        ['9', 'sintetizadores y 3 kits de batería'],
        ['7', 'efectos en el mezclador'],
      ],
      stack: ['React 19', 'TypeScript', 'Vite 8', 'Web Audio', 'Python 3.12', 'FastAPI', 'WORLD', 'ffmpeg', 'IndexedDB', 'MCP'],
    },
  },
  {
    slug: 'ventasmaker',
    nombre: 'VentasMaker',
    icono: 'store',
    titular: 'Catálogo, caja e inventario sin mensualidad',
    resumen: 'La tienda, el punto de venta y el stock usan la misma planilla de Google. Funciona en una tienda de Puerto Montt.',
    imagen: true,
    alt: 'Reporte de ventas diarias de VentasMaker con una tienda de ejemplo',
    claves: ['JavaScript', 'Apps Script', 'Google Sheets'],
    ficha: {
      titulo: 'VentasMaker: catálogo, caja e inventario de tienda',
      descripcion: 'Catálogo en línea, punto de venta con lector de códigos e inventario para una tienda de Puerto Montt, sobre Google Sheets y sin mensualidad.',
      tipo: 'BusinessApplication',
      sistema: 'Web',
      enlaces: [
        { label: 'Ver el catálogo', href: 'https://seiler18.github.io/VentasMaker/', icono: 'external-link' },
        { label: 'Ver el código', href: 'https://github.com/seiler18/VentasMaker', icono: 'github', tipo: 'linea' },
      ],
      datos: [
        ['Estado', 'En producción'],
        ['Desde', 'Septiembre de 2026'],
        ['Código', 'Público'],
      ],
      problema:
        'Una tienda de Puerto Montt pagaba una mensualidad por un catálogo sin categorías, y llevaba las ventas y el inventario por fuera.',
      funciones: [
        ['Retiro o despacho', 'El cliente arma su pedido en el catálogo. Si retira en la tienda recibe un número; si pide despacho, lo coordina por WhatsApp.'],
        ['Caja sobre el catálogo', 'Lee códigos con pistola o cámara, registra el medio de pago y descuenta el stock.'],
        ['Ingreso de mercadería', 'Cada prenda que llega se escanea, y cada cambio de stock deja una fila de movimiento.'],
        ['Reportes y etiquetas', 'Ventas por día, semana, mes y año, más vendidos y stock bajo. Lo que no trae código de fábrica recibe una etiqueta.'],
      ],
      decisiones: [
        ['Google Sheets como base de datos', 'No hay servidor que pagar, y la tienda ve y corrige sus datos en una herramienta que ya usa.'],
        ['Un cobro no se registra dos veces', 'Apps Script puede responder con un error después de haber ejecutado la acción. Cada cobro lleva una clave, y el servidor reconoce la repetida.'],
        ['Pintar antes de que responda Google', 'Medí llamadas de hasta 73 segundos. La tienda muestra primero una copia local y después aplica los datos vivos.'],
        ['El pedido no reserva stock', 'Pedir no exige cuenta. Si reservara unidades, una ráfaga de pedidos falsos dejaría la tienda vacía.'],
      ],
      cifras: [
        ['$0', 'al mes en servidor, base de datos y API'],
        ['440', 'productos migrados del catálogo anterior'],
        ['125', 'pruebas del servidor'],
      ],
      stack: ['JavaScript', 'Vite', 'Google Apps Script', 'Google Sheets', 'ZXing', 'JsBarcode', 'GitHub Pages'],
    },
  },
  {
    slug: 'vigia',
    nombre: 'Vigía',
    icono: 'thermometer',
    titular: 'Temperatura, FPS y RAM a la vista en Windows',
    resumen: 'Una franja en el borde de la pantalla avisa antes de que el equipo se sobrecaliente jugando. Gratis y sin drivers.',
    imagen: true,
    alt: 'Franja de Vigía con la temperatura de la GPU y del procesador, los FPS y la RAM',
    claves: ['C#', '.NET 10', 'WPF'],
    ficha: {
      titulo: 'Vigía: temperatura, FPS y RAM mientras se juega',
      descripcion: 'Monitor gratuito para Windows con la temperatura de GPU y CPU, los FPS y la RAM mientras se juega, sin drivers ni inyección en el juego.',
      tipo: 'UtilitiesApplication',
      sistema: 'Windows 10, Windows 11',
      enlaces: [
        { label: 'Descargar', href: 'https://seiler18.github.io/Curriculo/projects/Vigia/index.html', icono: 'download' },
        { label: 'Ver el código', href: 'https://github.com/seiler18/vigia-pc', icono: 'github', tipo: 'linea' },
      ],
      datos: [
        ['Estado', 'Publicada, v0.3.0'],
        ['Desde', 'Noviembre de 2026'],
        ['Código', 'Público'],
      ],
      problema:
        'Jugando en un notebook, la GPU llegaba a 86 °C y el procesador pasaba de 88 °C sin que nada lo mostrara. Quería verlo sin instalar drivers, sin permisos de administrador y sin tocar el juego.',
      funciones: [
        ['Estado que se lee de reojo', 'Una frase y un color resumen el equipo. Hay una paleta para daltonismo.'],
        ['FPS y 1 % bajo', 'Los cuadros por segundo del juego y el 1 % bajo, que revela los tirones que el promedio esconde.'],
        ['Temperatura y tendencia', 'Carga, máxima de la sesión y los últimos dos minutos de GPU y procesador.'],
        ['Cualquier borde de la pantalla', 'Reserva su lugar como la barra de tareas: no tapa los botones de las ventanas.'],
      ],
      decisiones: [
        ['FPS sin inyectarse en el juego', 'Cuento los eventos que Windows emite al presentar cada cuadro. Inyectarse es lo que vigilan los sistemas antitrampas.'],
        ['Temperatura sin driver de kernel', 'Uso la zona térmica de Windows, a cambio de una lectura del procesador menos exacta. La alternativa cargaba un driver y exigía administrador.'],
        ['Permiso mínimo', 'Un botón agrega al usuario a un grupo de Windows una sola vez, en vez de correr toda la aplicación como administrador.'],
        ['Descarga comprobable', 'Cada versión trae su hash SHA-256 y una atestación de que la compiló el flujo público del repositorio.'],
      ],
      cifras: [
        ['< 0,1 %', 'de procesador con un juego abierto'],
        ['45 MB', 'de RAM, aproximados'],
        ['1', 'dependencia externa'],
      ],
      stack: ['C#', '.NET 10', 'WPF', 'ETW', 'D3DKMT', 'GitHub Actions'],
    },
  },
  {
    slug: 'iso-toolkit',
    nombre: 'ISO Toolkit',
    icono: 'list-checks',
    titular: 'Material abierto para implementar normas ISO',
    resumen: 'Correspondencia entre seis normas, ocho métodos de trabajo y un generador que arma la estructura documental de una pyme.',
    imagen: true,
    alt: 'Matriz de correspondencia entre seis normas ISO, con lo que se documenta una sola vez',
    claves: ['Python', 'JSON', 'CC BY-SA'],
    ficha: {
      titulo: 'ISO Toolkit: material abierto de normas ISO',
      descripcion: 'Material abierto en español para implementar un sistema de gestión ISO integrado en una pyme: seis normas, ocho métodos y un generador en Python.',
      tipo: 'BusinessApplication',
      sistema: 'Windows, macOS, Linux',
      enlaces: [
        { label: 'Ver en GitHub', href: 'https://github.com/seiler18/iso-toolkit', icono: 'github' },
        { label: 'Ver la correspondencia', href: 'https://seiler18.github.io/sistemas-gestion/correspondencia/', icono: 'table', tipo: 'linea', externo: false },
      ],
      datos: [
        ['Estado', 'Publicado'],
        ['Desde', 'Agosto de 2026'],
        ['Licencia', 'CC BY-SA 4.0'],
        ['Código', 'Público'],
      ],
      problema:
        'Una pyme que sigue varias normas puede terminar con un sistema por cada una y los mismos documentos repetidos. Este material muestra qué se documenta una sola vez y qué va por separado.',
      funciones: [
        ['Correspondencia entre normas', 'En qué cláusula trata cada tema cada una de las seis normas, y si se documenta una vez, por secciones o aparte.'],
        ['Generador de estructura', 'Un comando crea las carpetas, 19 documentos base y la lista maestra para las normas elegidas.'],
        ['Listas de verificación', 'Exporta a CSV lo que hay que revisar, con columnas para estado, evidencia, brecha y responsable.'],
        ['Ocho métodos', 'Guías paso a paso para brechas, riesgos, auditoría interna, no conformidades y otras tareas.'],
      ],
      decisiones: [
        ['Un solo catálogo de datos', 'Cláusulas, controles y correspondencias viven en un JSON, y la tabla publicada se genera desde ahí.'],
        ['Referencias, no copia', 'Cito el número y el título de cada cláusula, y explico con mis palabras qué hay que demostrar: las normas tienen derechos de autor. El material no reemplaza la norma comprada.'],
        ['Solo biblioteca estándar', 'El generador corre con Python 3.10 o superior sin instalar nada más.'],
      ],
      cifras: [
        ['45', 'temas en la tabla de correspondencia'],
        ['93', 'controles en el borrador de Declaración de Aplicabilidad'],
        ['19', 'documentos base'],
      ],
      stack: ['Python 3.10+', 'JSON', 'Markdown', 'CSV'],
    },
  },
  {
    slug: 'webmaker',
    nombre: 'WebMaker',
    icono: 'wrench',
    titular: 'El taller con el que hago los sitios',
    resumen: 'Una plantilla propia, un verificador y un procedimiento que va de los documentos del cliente al sitio publicado.',
    imagen: true,
    alt: 'Configurador de sitios con la vista previa al lado del formulario',
    claves: ['Vite', 'JavaScript', 'GitHub Actions'],
    ficha: {
      titulo: 'WebMaker: taller propio de sitios web',
      descripcion: 'Taller de sitios web con plantilla propia en Vite, verificador antes de publicar y un procedimiento que parte de los documentos del cliente.',
      tipo: 'DeveloperApplication',
      sistema: 'Windows, macOS, Linux',
      enlaces: [
        { label: 'Armar un sitio', href: '/configurador/', icono: 'palette' },
        { label: 'Ver el código', href: 'https://github.com/seiler18/WebMaker', icono: 'github', tipo: 'linea' },
      ],
      datos: [
        ['Estado', 'En uso'],
        ['Desde', 'Agosto de 2026'],
        ['Código', 'Público'],
      ],
      problema:
        'Cada sitio nuevo obligaba a decidir otra vez la arquitectura, el despliegue y el acabado, y a repetir errores ya corregidos.',
      funciones: [
        ['Briefing antes del código', 'Se leen los documentos del cliente, se pregunta solo lo que falta y queda un briefing que sirve de contrato.'],
        ['Plantilla sin framework', 'HTML, CSS y JavaScript con Vite. Un registro de secciones define el menú y el orden.'],
        ['Verificador antes de publicar', 'Marcadores sin rellenar, archivos inexistentes, colores fuera del sistema: si algo falla, el sitio no se publica.'],
        ['Sitios autónomos', 'Cada sitio hereda sus instrucciones y su registro de decisiones, y se mantiene sin volver al taller.'],
      ],
      decisiones: [
        ['Las reglas se comprueban solas', 'Las reglas de acabado estaban escritas y se rompieron igual. Las convertí en comprobaciones del build.'],
        ['Marcadores en vez de ejemplos', 'Un valor de ejemplo creíble puede publicarse sin que nadie lo note. Un marcador sin rellenar detiene el build.'],
        ['Crece con el segundo uso', 'Un bloque entra a la plantilla cuando lo pide un segundo proyecto.'],
      ],
      cifras: [
        ['17', 'puntos que revisa el verificador'],
        ['33', 'errores documentados con su causa y su arreglo'],
        ['3', 'sitios publicados'],
      ],
      stack: ['Vite 8', 'HTML', 'CSS', 'JavaScript', 'Node.js', 'GitHub Actions', 'GitHub Pages'],
    },
  },
  {
    slug: 'calmaventura',
    nombre: 'Calmaventura',
    icono: 'mountain',
    titular: 'Caminatas y ambientes de calma del sur de Chile',
    resumen: 'El sitio de mi canal de naturaleza: un sendero de fotos y tres ambientes que suenan en la página y se apagan solos.',
    imagen: true,
    alt: 'Portada de Calmaventura: dos personas miran un volcán sobre las nubes',
    claves: ['WebGL', 'Web Audio', 'Vite'],
    enlace: { label: 'Ver el sitio', href: 'https://seiler18.github.io/calmaventura/' },
  },
  {
    slug: 'meglier',
    nombre: 'Meglier',
    icono: 'youtube',
    titular: 'Las normas ISO, en simple',
    resumen: 'Mi canal de YouTube sobre gestión y auditoría interna, unido al sitio de sistemas de gestión.',
    imagen: true,
    alt: 'Logo de Meglier con su lema, Mejora en simple',
    claves: ['YouTube', 'Animación 3D', 'ISO'],
    enlace: { label: 'Conocer el canal', href: 'https://seiler18.github.io/sistemas-gestion/#aprende' },
    soloHub: true,
  },
  {
    slug: 'opciones',
    nombre: 'Opciones S.A.',
    icono: 'building-2',
    titular: 'Sitio corporativo de una empresa TI chilena',
    resumen: 'Tema propio de WordPress sin complementos, con formulario protegido contra spam y guía de entrega para el área de sistemas.',
    claves: ['WordPress', 'PHP', 'CSS'],
    enlace: { label: 'Ver la maqueta', href: 'https://seiler18.github.io/OPCIONES/' },
  },
  {
    slug: 'ceder',
    nombre: 'CEDER SpA',
    icono: 'landmark',
    titular: 'Perfil de un centro de estudios regionales',
    resumen: 'Sitio institucional pensado también para postular a licitaciones públicas. El primero que salió del taller.',
    claves: ['Vite', 'HTML', 'CSS'],
    enlace: { label: 'Ver el sitio', href: 'https://seiler18.github.io/ceder/' },
  },
]

export const conFicha = proyectos.filter(p => p.ficha)

export const seccionProyectos = {
  rotulo: 'Funcionando hoy',
  titulo: 'Proyectos publicados',
}
