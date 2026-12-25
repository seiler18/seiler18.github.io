/* ============================================================
   AGENDA — pedir una conversación de 20 minutos

   ES UN PEDIDO, NO UNA RESERVA. El sitio no tiene servidor ni lee ningún
   calendario: se ofrecen los horarios en que Jesús atiende y él confirma cada
   uno. Por eso ningún texto dice «reservada» ni «quedan N horas».

   Las `horas` son de Chile y van fuera de la jornada laboral. Los feriados no
   se ofrecen: los calcula src/agenda/feriados.js.
   El `id` de cada motivo se puede enlazar desde otro sitio:
   https://seiler18.github.io/?motivo=iso#agenda
   ============================================================ */

export const agenda = {
  rotulo: 'Primera conversación sin costo',
  titulo: 'Agende 20 minutos conmigo',
  bajada: 'Elija un horario y le confirmo por correo o WhatsApp.',

  // Hasta cuándo se puede pedir, contado desde hoy. El calendario avanza solo.
  diasAnticipacion: 90,
  diasSemana: [1, 2, 3, 4, 5], // 0 = domingo
  horas: ['19:00', '19:30', '20:00', '20:30'],

  tituloPuntos: 'En esos 20 minutos',

  motivos: [
    {
      id: 'iso',
      label: 'Sistema ISO',
      icono: 'shield-check',
      puntos: [
        'Me cuenta qué norma le piden y para cuándo.',
        'Vemos qué tiene hoy y qué falta.',
        'Sale con el primer paso definido, lo haga conmigo o no.',
      ],
    },
    {
      id: 'web',
      label: 'Sitio web',
      icono: 'app-window',
      puntos: [
        'Me cuenta qué hace y a quién quiere llegar.',
        'Definimos qué secciones necesita.',
        'Sale con una estructura para su sitio.',
      ],
    },
    {
      id: 'empleo',
      label: 'Oferta de trabajo',
      icono: 'briefcase',
      puntos: [
        'Me presenta el cargo y el equipo.',
        'Le muestro proyectos míos funcionando.',
        'Resolvemos sus dudas sobre mi experiencia.',
      ],
    },
  ],
}
