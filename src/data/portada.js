/* Portada del hub. La bajada nombra lo que hay detrás de cada puerta de abajo. */
export const portada = {
  titulo: 'Normas, sistemas y sitios que se sostienen',
  bajada: 'Soy Jesús Seiler. Ordeno sistemas de gestión ISO, desarrollo software y construyo sitios web.',
  acciones: [
    { label: 'Agendar 20 minutos', href: '#agenda', icono: 'calendar-check' },
    { label: 'Ver proyectos', href: '#proyectos', icono: 'folder-kanban', tipo: 'linea' },
  ],
  foto: { src: '/assets/img/jesus-seiler', alt: 'Retrato de Jesús Seiler' },
  // El título va con su país: es venezolano.
  pie: [['Auditor interno', 'en 6 normas ISO'], ['Ingeniero civil,', 'U. del Zulia, Venezuela']],
}
