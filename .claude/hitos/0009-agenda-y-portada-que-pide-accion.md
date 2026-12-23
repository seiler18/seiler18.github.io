# 0009 — Sección «Agenda» y portada con llamada a la acción

- **Fecha:** 2026-12-23
- **Estado:** completado
- **Commits:** el commit que acompaña a este hito

## Contexto
El hub repartía tráfico pero no pedía nada: el botón principal era «Ver en qué
trabajo». Jesús quiso tomar lo mejor de la página de un amigo
(estudio.greenfunnel.pro/gerard, sobre GoHighLevel), sin perder la identidad
ni la estructura propias.

De esa página se tomó el método: foto y nombre primero, una sola acción que se
repite, qué pasa en la reunión y qué se lleva quien agenda.

## Qué se hizo
- `src/data/agenda.js`, `src/components/sections/agenda.js`: motivo, día y
  hora, con lo que se trata según el motivo. Se envía por FormSubmit o
  WhatsApp. `?motivo=iso|web|empleo#agenda` llega con el motivo elegido.
- `src/lib/correo.js`: el envío por FormSubmit, compartido con Contacto.
- Portada: foto (`assets/img/jesus.webp`), botón «Agendar 20 minutos», cifras
  y bajada más corta.

## Decisiones y alternativas descartadas
- **Pedido y no reserva.** Sin servidor no se conoce la disponibilidad: Jesús
  confirma cada hora. Un calendario externo (Cal.com) queda como mejora si
  llegan suficientes pedidos.
- **Sin escasez simulada.** La página de referencia marca como ocupadas horas
  que están libres para verse más solicitada. Aquí no: contradice lo que vende
  un auditor.
- **Sin GoHighLevel.** Es un CRM de pago, y con este volumen no se justifica.
- **Conversación gratuita y sin cobro en línea.** La ruta de EmpresaMaker está
  en la etapa previa a cobrar.

## Consecuencias
Los horarios se cambian en `src/data/agenda.js`. Un motivo nuevo es un objeto
más en `motivos`.

## Pendiente
- Ninguno en el hub: Jesús aprobó horarios y aspecto el 2026-12-23.
- Los enlaces desde sistemas-gestion (`?motivo=iso`) y Curriculo
  (`?motivo=empleo`) van en el hito de cada sitio.
