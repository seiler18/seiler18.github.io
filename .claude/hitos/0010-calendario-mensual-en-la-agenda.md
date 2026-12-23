# 0010 — Calendario mensual en la agenda

- **Fecha:** 2026-12-23
- **Estado:** completado
- **Commits:** el commit que acompaña a este hito

## Contexto
La agenda (hito 0009) mostraba 8 días hábiles. Jesús quiere que se pueda pedir
hora para dentro de dos meses.

## Qué se hizo
- `src/components/sections/agenda.js`: calendario por meses, desde mañana y
  hasta `diasAnticipacion` (90) días. Avanza solo, también en una pestaña que
  quedó abierta de un día para otro.
- `src/data/agenda.js`: los feriados admiten fecha completa para los movibles.
- El pedido lleva el año en la fecha.

## Decisiones y alternativas descartadas
- **Desde mañana y no desde hoy:** cada hora se confirma a mano.
- **90 días y no sin límite:** más lejos, la fecha se olvida o se mueve.
- **Todos los meses en el DOM, uno visible:** el día elegido no se pierde al
  mirar otro mes y sigue sirviendo la validación del navegador.

## Consecuencias
Cada año hay que agregar los feriados movibles (Viernes Santo y los que se
trasladan a lunes) en `feriados`.

## Pendiente
Ninguno.
