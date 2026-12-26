/* ============================================================
   IDENTIDAD DEL HUB

   Es la puerta de entrada: quien llega ve quién es Jesús, qué ha hecho y a
   cuál de los otros sitios ir. De aquí salen la cabecera, el pie, los
   metadatos y los archivos para buscadores.
   ============================================================ */

export const site = {
  sitio: 'hub',
  base: '/', // la misma de vite.config.js; lo comprueba `npm run check`
  url: 'https://seiler18.github.io/',
  nombre: 'Jesús Seiler',
  persona: 'Jesús Seiler',
  oficio: 'Normas, sistemas y sitios',
  firma: 'Analista de sistemas, desarrollador y auditor interno en seis normas ISO, en Puerto Montt.',
  colorBarra: '#0a2b45',

  menu: [
    { id: 'inicio', largo: 'Inicio', corto: 'Inicio', icono: 'house' },
    { id: 'trabajo', largo: 'En qué trabajo', corto: 'Trabajo', icono: 'layout-grid' },
    { id: 'proyectos', largo: 'Proyectos', corto: 'Proyectos', icono: 'folder-kanban' },
    { id: 'agenda', largo: 'Agenda', corto: 'Agenda', icono: 'calendar-check' },
    { id: 'contacto', largo: 'Contacto', corto: 'Contacto', icono: 'send' },
  ],
  accion: { label: 'Agendar 20 minutos', href: '/#agenda', icono: 'calendar-check' },
  privacidad: '/privacidad/',

  canales: [
    { label: 'ichbinseiler@gmail.com', href: 'mailto:ichbinseiler@gmail.com', icono: 'mail' },
    { label: 'WhatsApp', href: 'https://wa.me/56953292612', icono: 'whatsapp' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ichbinseiler/', icono: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/seiler18', icono: 'github' },
  ],

  imagen: { src: '/assets/img/og.jpg', alt: 'Jesús Seiler: normas, sistemas y sitios que se sostienen' },

  // Lo único externo del sitio: el servicio que reenvía los formularios.
  origenes: { conectar: ['https://formsubmit.co'], formularios: ['https://formsubmit.co'] },

  // Lo que cuelga del mismo dominio y no es de este repo.
  vecinos: ['sistemas-gestion', 'Curriculo', 'FinanzasMaker', 'VideoMaker', 'MusicMaker', 'VentasMaker', 'OPCIONES', 'ceder', 'calmaventura'],
  archivos: {
    // Un rastreador solo lee el robots.txt de la raíz del dominio, que es el
    // de este repo: por eso anuncia también los mapas de los otros sitios.
    'robots.txt': `User-agent: *
Allow: /

Sitemap: https://seiler18.github.io/sitemap.xml
Sitemap: https://seiler18.github.io/sistemas-gestion/sitemap.xml
Sitemap: https://seiler18.github.io/Curriculo/sitemap.xml
Sitemap: https://seiler18.github.io/calmaventura/sitemap.xml
`,
    // A quién avisar de un fallo de seguridad en cualquier cosa de este dominio
    // (RFC 9116). La norma pide vencimiento a menos de un año: cada publicación
    // lo corre.
    '.well-known/security.txt': `Contact: mailto:ichbinseiler@gmail.com
Expires: ${new Date(Date.now() + 360 * 864e5).toISOString().slice(0, 10)}T00:00:00Z
Preferred-Languages: es, en
Canonical: https://seiler18.github.io/.well-known/security.txt
`,
  },
}
