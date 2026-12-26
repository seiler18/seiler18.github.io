# 0015 — Dominio propio: jesusseiler.com

- **Fecha:** 2026-12-26
- **Estado:** completado
- **Commits:** `91d4257` y el que acompaña a este hito

## Contexto
Los sitios vivían en `seiler18.github.io`. Jesús quería dominio propio, no
depender solo de GitHub y pagar un solo dominio al año.

## Qué se hizo
- `jesusseiler.com` comprado en Cloudflare. El hub es su dominio en GitHub
  Pages, y los demás proyectos lo heredan: `/Curriculo/`, `/sistemas-gestion/`…
- `calmaventura.jesusseiler.com` es un sitio aparte, con base `/`.
- `meglier`, `iso` y `curriculo.jesusseiler.com` solo redirigen (regla de
  redirección en Cloudflare, no código).
- Correos `hola@`, `calmaventura@` y `meglier@`, con reenvío.
- Dirección nueva en los enlaces, tarjetas, PDF y mapas de los tres sitios.

## Decisiones y alternativas descartadas
- **El HTTPS lo pone Cloudflare (registros con proxy), no GitHub.** GitHub tarda
  en emitir su certificado y mientras tanto los sitios salen sin estilos: su CSP
  pide todo por https. En la API de Pages el certificado queda en `null`.
- **Apagado en Cloudflare:** la analítica automática y la ofuscación de correos.
  Las dos inyectan un script que la CSP bloquea.
- **Un dominio y no uno por marca.** `calmaventura.com` se compra si el canal
  toma público; el subdominio quedaría redirigiendo.

## Consecuencias
- Quien entre por la dirección vieja llega igual: GitHub redirige.
- Un proyecto nuevo de Pages sale en `jesusseiler.com/<repo>/` sin hacer nada.
- El inicio de sesión con Google exige `https://jesusseiler.com` en los orígenes
  del cliente OAuth. FinanzasMaker ya lo tiene.
- La app de VideoMaker ya instalada pide `version.json` a la dirección vieja y el
  navegador le corta la redirección: no avisa de versiones nuevas hasta la
  siguiente.
