/* ============================================================
   CONTACTO

   NUNCA va aquí una clave: esto se publica en claro. El formulario usa
   FormSubmit, que no necesita credenciales. La primera vez que un buzón recibe
   un envío, FormSubmit manda un correo de confirmación que hay que aceptar.
   ============================================================ */

export const contacto = {
  rotulo: 'Respondo yo',
  titulo: 'Escríbame',
  correo: 'ichbinseiler@gmail.com',
  whatsapp: '56953292612', // internacional, sin signos
  motivos: ['Sistemas de gestión ISO', 'Un sitio web', 'Una oferta de trabajo', 'Otro motivo'],
  canales: [
    { icono: 'mail', nombre: 'Correo', valor: 'ichbinseiler@gmail.com', href: 'mailto:ichbinseiler@gmail.com' },
    { icono: 'whatsapp', nombre: 'WhatsApp', valor: '+56 9 5329 2612', href: 'https://wa.me/56953292612' },
    { icono: 'linkedin', nombre: 'LinkedIn', valor: 'in/ichbinseiler', href: 'https://www.linkedin.com/in/ichbinseiler/' },
    { icono: 'map-pin', nombre: 'Dónde estoy', valor: 'Puerto Montt, Chile. Trabajo a distancia' },
  ],
}
