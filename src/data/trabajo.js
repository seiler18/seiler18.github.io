/* ============================================================
   LAS CUATRO PUERTAS

   Cada una lleva a un sitio que ya existe. No se agregan servicios nuevos sin
   que Jesús lo pida (ver el CLAUDE.md, «Qué se ofrece»).

   Los tres sitios propios se abren en la misma pestaña: comparten cabecera y
   el paso de uno a otro va animado. Lo que no es suyo, en otra.
   ============================================================ */

export const trabajo = {
  rotulo: 'Elija por dónde entrar',
  titulo: 'En qué trabajo',
  puertas: [
    {
      dibujo: 'planta',
      titulo: 'Sistemas de gestión ISO',
      texto: 'Estructura documental, diagnóstico de brechas e integración de normas. Auditor interno en 9001, 14001, 45001, 27001, 22301 y 20000-1.',
      enlace: { label: 'Ver servicios', href: 'https://seiler18.github.io/sistemas-gestion/' },
    },
    {
      dibujo: 'alzado',
      titulo: 'Sitios web',
      texto: 'Rápidos, seguros y hechos sobre una plantilla propia. Elija estructura, color y letra, y vea el suyo mientras lo arma.',
      enlace: { label: 'Armar el mío', href: '/configurador/' },
    },
    {
      dibujo: 'perfil',
      titulo: 'Currículum',
      texto: 'Experiencia en desarrollo sobre ERP, datos y gestión, con certificados que se pueden comprobar y el PDF en español e inglés.',
      enlace: { label: 'Ver el currículum', href: 'https://seiler18.github.io/Curriculo/' },
    },
    {
      dibujo: 'despiece',
      titulo: 'Código a la vista',
      texto: 'ISO Toolkit, WebMaker, VentasMaker y Vigía están publicados con su código.',
      enlace: { label: 'Ver en GitHub', href: 'https://github.com/seiler18', externo: true },
    },
  ],
}
