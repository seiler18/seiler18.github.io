/* ============================================================
   AGENDA — pedir una conversación de 20 minutos

   ES UN PEDIDO, NO UNA RESERVA. El sitio no tiene servidor ni lee ningún
   calendario: se ofrecen los horarios en que Jesús atiende y él confirma
   cada uno. Por eso ningún texto dice «reservada» ni «quedan N horas»:
   sería inventar una disponibilidad que aquí no se conoce.

   Las `horas` son de Chile y van fuera de la jornada laboral.
   El `id` de cada motivo se puede enlazar desde otro sitio:
   https://seiler18.github.io/?motivo=iso#agenda
   ============================================================ */

export const agenda = {
  eyebrow: 'Primera conversación sin costo',
  titulo: 'Agende 20 minutos conmigo',
  subtitulo: 'Elija un horario y le confirmo por correo o WhatsApp.',

  // Hasta cuándo se puede pedir, contado desde hoy. El calendario avanza solo.
  diasAnticipacion: 90,
  diasSemana: [1, 2, 3, 4, 5], // 0 = domingo
  horas: ['19:00', '19:30', '20:00', '20:30'],

  // MM-DD para los de fecha fija; AAAA-MM-DD para los que cambian cada año.
  feriados: [
    '01-01', '05-01', '05-21', '07-16', '08-15', '09-18', '09-19', '11-01', '12-08', '12-25',
    '2027-03-26', // Viernes Santo
  ],

  tituloPuntos: 'En esos 20 minutos',

  motivos: [
    {
      id: 'iso',
      label: 'Sistema ISO',
      icon: 'fa-solid fa-shield-halved',
      puntos: [
        'Me cuenta qué norma le piden y para cuándo.',
        'Vemos qué tiene hoy y qué falta.',
        'Sale con el primer paso definido, lo haga conmigo o no.',
      ],
    },
    {
      id: 'web',
      label: 'Sitio web',
      icon: 'fa-solid fa-window-maximize',
      puntos: [
        'Me cuenta qué hace y a quién quiere llegar.',
        'Definimos qué secciones necesita.',
        'Sale con una estructura para su sitio.',
      ],
    },
    {
      id: 'empleo',
      label: 'Oferta de trabajo',
      icon: 'fa-solid fa-user-tie',
      puntos: [
        'Me presenta el cargo y el equipo.',
        'Le muestro proyectos míos funcionando.',
        'Resolvemos sus dudas sobre mi experiencia.',
      ],
    },
  ],
}
