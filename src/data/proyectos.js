/* ============================================================
   PROYECTOS PUBLICADOS

   Las «cuatro puertas» de arriba dicen QUÉ se ofrece; esta sección enseña
   que ya está hecho. Va separada a propósito: meter estos proyectos como
   puertas nuevas mezclaría servicios con casos, y quien compara necesita
   ver las dos cosas por separado.

   Solo entra lo que está EN PRODUCCIÓN y responde: un enlace roto aquí
   cuenta lo contrario de lo que pretende la sección. VideoMaker y MusicMaker entran con su
   demo web: sus repositorios son privados y la ficha no los enlaza. Los ejercicios de
   práctica viven en el portafolio del currículum, no aquí.

   OPCIONES enlaza a la maqueta de GitHub Pages y no al repositorio: el
   repo es privado (es el sitio de un cliente) y la maqueta es lo que se
   enseña a Gerencia.
   ============================================================ */

export const proyectos = {
  id: 'proyectos',
  eyebrow: 'Ya en producción',
  titulo: 'Proyectos publicados',
  // Ya no «cada tarjeta abre el sitio en vivo»: Vigía es una app de
  // escritorio y su tarjeta abre la ficha con la descarga.
  subtitulo: 'Trabajo real, funcionando hoy.',
  filtro: false,
  densidad: 'amplia',

  items: [
    {
      titulo: 'FinanzasMaker',
      texto:
        'Gastos, ingresos e inversiones por día, mes y año, leídos de los avisos de los bancos: sin pedir claves bancarias. Una app Android propia (Kotlin y Jetpack Compose, con entrada por Google) escucha las notificaciones, las vuelve movimientos y muestra el resumen y los consejos. La página suma, compara y da consejos de ahorro, y una segunda lleva la cartera de acciones. Base en Supabase con acceso por fila y registro cerrado.',
      icon: 'fa-solid fa-wallet',
      enlace: { label: 'Ver la demo', href: 'https://seiler18.github.io/FinanzasMaker/', externo: true },
    },
    {
      titulo: 'Seregenera',
      texto:
        'Marketplace multi-proveedor de productos, experiencias y servicios regenerativos para el turismo colombiano: catálogo sobre MariaDB, carrito único para varios proveedores, reseñas de quienes compraron, registro con segundo factor, panel de administración y comunidad. Next.js en un hosting Node.js de Hostinger.',
      icon: 'fa-solid fa-leaf',
      enlace: { label: 'Ver el marketplace', href: 'https://seregenera.com/', externo: true },
    },
    {
      titulo: 'VentasMaker',
      texto:
        'Catálogo, punto de venta e inventario para una tienda de Puerto Montt, sin mensualidad: pedido por WhatsApp o reserva para retiro con número, venta con lector de códigos, reportes y etiquetas. Front estático y Google Sheets con Apps Script como base de datos.',
      icon: 'fa-solid fa-cash-register',
      enlace: { label: 'Ver el catálogo', href: 'https://seiler18.github.io/VentasMaker/', externo: true },
    },
    {
      titulo: 'VideoMaker',
      texto:
        'Editor de video propio con línea de tiempo: voz clonada, subtítulos automáticos palabra por palabra, animaciones y escenas 3D, y exportación lista para TikTok, Reels, Shorts y YouTube. Una sola interfaz en el navegador, en Windows y en Android, y Claude lo edita por un servidor MCP propio. La demo web no clona voz ni exporta: eso lo hace la app de escritorio. Python con FastAPI, React 19, Remotion y Capacitor. AGPL-3.0 o licencia comercial.',
      icon: 'fa-solid fa-film',
      enlace: { label: 'Ver la demo', href: 'https://seiler18.github.io/VideoMaker/', externo: true },
    },
    {
      titulo: 'MusicMaker',
      texto:
        'Estudio de música propio, hermano de VideoMaker: secuenciador de patrones, piano roll, batería y sintetizadores propios, mezclador con efectos y grabación con el micrófono. El sonido corre en el navegador con Web Audio, así que la demo compone, mezcla y baja el WAV sin instalar nada; la app de escritorio afina la voz, quita el ruido, exporta MP3 a la sonoridad de cada red y manda el tema a VideoMaker. Claude compone sobre el mismo proyecto por MCP. React 19, Web Audio y Python con FastAPI. AGPL-3.0 o licencia comercial.',
      icon: 'fa-solid fa-music',
      enlace: { label: 'Ver la demo', href: 'https://seiler18.github.io/MusicMaker/', externo: true },
    },
    {
      titulo: 'Vigía',
      texto:
        'App de escritorio para Windows: una franja en cualquier borde de la pantalla con la temperatura de la GPU y del CPU, los FPS y la RAM mientras juegas, que avisa antes de que el equipo se sobrecaliente. Reserva su espacio como la barra de tareas, se personaliza con doble clic y trae un botón que activa el permiso de los FPS. Sin drivers, sin administrador y sin inyectarse en el juego. C#, WPF y .NET 10.',
      icon: 'fa-solid fa-temperature-half',
      enlace: { label: 'Ver y descargar', href: 'https://seiler18.github.io/Curriculo/projects/Vigia/index.html', externo: true },
    },
    {
      titulo: 'ISO Toolkit',
      texto:
        'Material abierto para implementar un sistema de gestión ISO integrado en una pyme: mapa Anexo SL de seis normas con su correspondencia por subapartado, ocho métodos (brechas, riesgos, auditoría interna…), los 93 controles del Anexo A de ISO/IEC 27001 y un generador en Python de la estructura del sistema, la lista maestra y la Declaración de Aplicabilidad. Licencia CC BY-SA 4.0.',
      icon: 'fa-solid fa-list-check',
      enlace: { label: 'Ver en GitHub', href: 'https://github.com/seiler18/iso-toolkit', externo: true },
    },
    {
      titulo: 'Sitio corporativo Opciones S.A.',
      texto:
        'Nuevo sitio de una empresa chilena de soluciones TI y data center: tema propio de WordPress sin plugins, formulario con protección anti-spam y bandeja de mensajes, y una guía de entrega para el área de Sistemas.',
      icon: 'fa-solid fa-building',
      enlace: { label: 'Ver la maqueta', href: 'https://seiler18.github.io/OPCIONES/', externo: true },
    },
    {
      titulo: 'CEDER SpA',
      texto:
        'Perfil institucional de un centro de estudios de desarrollo regional, pensado también para postular a licitaciones públicas. El primer sitio fabricado con la plantilla propia.',
      icon: 'fa-solid fa-landmark',
      enlace: { label: 'Ver el sitio', href: 'https://seiler18.github.io/ceder/', externo: true },
    },
  ],
}
