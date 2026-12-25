/* ============================================================
   CONFIGURADOR — catálogo y textos

   Las paletas y las tipografías son las de WebMaker/referencia/paletas.md: lo
   que el visitante ve es lo que va a recibir. Si WebMaker suma una, se suma
   aquí. Los `id`, `nombre` y `label`, y las opciones de objetivo y plazo,
   salen tal cual en el briefing que leen las skills de WebMaker.
   ============================================================ */

export const BUZON = 'ichbinseiler@gmail.com'

const paleta = (id, nombre, para, [bg, bg2, surface, primario, claro, acento, texto, tenue, fuerte, borde]) => ({
  id, nombre, para, c: { bg, bg2, surface, primario, claro, acento, texto, tenue, fuerte, borde },
})

export const PALETAS = [
  paleta('tech', 'Tech Corporate', 'Tecnología y datos',
    ['#0a0e1a', '#0d1117', '#111827', '#2563eb', '#60a5fa', '#22d3ee', '#e5e7eb', '#94a3b8', '#ffffff', 'rgba(255,255,255,0.08)']),
  paleta('pizarra', 'Pizarra Institucional', 'Consultoría y legal',
    ['#0f1419', '#131a21', '#1a232c', '#3b6ea5', '#7ba7d4', '#9ab8d4', '#e8eaed', '#9aa5b1', '#ffffff', 'rgba(255,255,255,0.07)']),
  paleta('verde', 'Verde Territorio', 'Agro y medio ambiente',
    ['#0a1410', '#0d1a14', '#12241c', '#2d7a4f', '#5cb37f', '#a3e635', '#e4ebe6', '#93a89a', '#ffffff', 'rgba(255,255,255,0.08)']),
  paleta('cobre', 'Cobre y Grafito', 'Minería e industria',
    ['#111112', '#17171a', '#1f1f23', '#b45309', '#f59e0b', '#fbbf24', '#eae8e6', '#a3a09c', '#ffffff', 'rgba(255,255,255,0.08)']),
  paleta('marino', 'Marino Profundo', 'Pesca, turismo y salud',
    ['#071a24', '#0a212d', '#0f2c3a', '#0e7490', '#22a5c4', '#5eead4', '#e3edf0', '#8ea9b3', '#ffffff', 'rgba(255,255,255,0.08)']),
  paleta('papel', 'Papel Claro', 'Educación y mucho texto',
    ['#faf9f7', '#f3f1ee', '#ffffff', '#1d4ed8', '#2563eb', '#0e7490', '#1f2933', '#52616b', '#0b1116', 'rgba(15,23,42,0.10)']),
]

/* `titulos` y `texto` nombran las familias de estilos/configurador.css. */
export const TIPOGRAFIAS = [
  { id: 'raleway', nombre: 'Raleway', titulos: 'Maqueta Raleway', peso: 800, texto: 'Maqueta Raleway', siente: 'Limpio, técnico' },
  { id: 'montse', nombre: 'Montserrat / Open Sans', titulos: 'Maqueta Montserrat', peso: 800, texto: 'Maqueta Open Sans', siente: 'Corporativo clásico' },
  { id: 'playfair', nombre: 'Playfair Display / Lato', titulos: 'Maqueta Playfair', peso: 800, texto: 'Maqueta Lato', siente: 'Señorial, con oficio' },
  { id: 'grotesk', nombre: 'Space Grotesk / Inter', titulos: 'Maqueta Grotesk', peso: 700, texto: 'Maqueta Inter', siente: 'Actual, digital' },
  { id: 'bitter', nombre: 'Bitter / Source Sans 3', titulos: 'Maqueta Bitter', peso: 800, texto: 'Maqueta Source', siente: 'Editorial' },
]

/* En el orden del sitio. `menu` es el nombre corto de la barra de la maqueta. */
export const SECCIONES = [
  { id: 'inicio', label: 'Portada', menu: 'Inicio', base: true, fijo: true, desc: 'Qué ofrece, de un vistazo' },
  { id: 'nosotros', label: 'Quiénes somos', menu: 'Nosotros', base: true, desc: 'Historia y motivo' },
  { id: 'servicios', label: 'Servicios', menu: 'Servicios', base: true, desc: 'Lo que vende' },
  { id: 'proyectos', label: 'Proyectos o trabajos', titulo: 'Proyectos', menu: 'Proyectos', desc: 'Obras o casos con fotos' },
  { id: 'equipo', label: 'Equipo', menu: 'Equipo', desc: 'Personas y cargos' },
  { id: 'precios', label: 'Planes y precios', titulo: 'Planes', menu: 'Planes', desc: 'Tabla comparativa' },
  { id: 'preguntas', label: 'Preguntas frecuentes', menu: 'Preguntas', desc: 'Dudas resueltas' },
  { id: 'testimonios', label: 'Testimonios', menu: 'Opiniones', desc: 'Lo que dicen sus clientes' },
  { id: 'ubicacion', label: 'Dónde estamos', menu: 'Ubicación', desc: 'Dirección y horario' },
  { id: 'contacto', label: 'Contacto', menu: 'Contacto', base: true, fijo: true, desc: 'Formulario a su correo' },
]

/** Con más secciones que estas, la barra superior no alcanza. */
export const TOPE_BARRA = 7

export const ARMAZONES = [
  { id: 'topbar', nombre: 'Barra superior', desc: 'La habitual en empresas' },
  { id: 'sidebar', nombre: 'Columna lateral', desc: 'Para muchas secciones' },
]

export const TIENE = [
  { id: 'logo', label: 'Logo', desc: 'En archivo' },
  { id: 'textos', label: 'Los textos escritos', desc: 'Aunque sean borradores' },
  { id: 'fotos', label: 'Fotos propias', desc: 'Equipo o trabajos' },
  { id: 'dominio', label: 'Dominio contratado', desc: 'Un .cl o .com' },
  { id: 'web', label: 'Una web antigua', desc: 'Para reemplazar' },
  { id: 'nada', label: 'Nada de lo anterior', desc: 'Se parte de cero' },
]

export const OBJETIVOS = [
  'Que me escriban y pidan cotización',
  'Que me encuentren en Google cuando buscan lo que hago',
  'Que dejen de preguntarme lo mismo por teléfono',
  'Que se vea serio cuando me postulo a una licitación',
  'Que pueda mandar un enlace en vez de un PDF',
  'Otra cosa (la explico más abajo)',
]

export const PLAZOS = [
  'Hay una fecha: una licitación, una feria, una inauguración',
  'Este mes',
  'En dos o tres meses',
  'Estoy explorando, todavía no decido',
]

export const PASOS = ['El proyecto', 'Las secciones', 'El aspecto', 'Lo que ya tiene', 'Cómo le respondo']

/* Lo que muestra la maqueta mientras no haya nada escrito. */
export const EJEMPLO = {
  nombre: 'Su Empresa',
  dominio: 'nombre-de-la-empresa',
  eyebrow: 'Bienvenido',
  bajada: 'Aquí va la frase que explica a qué se dedican.',
}

export const textos = {
  titulo: 'Arme su sitio y véalo mientras lo hace',
  bajada: 'Cinco pasos, unos cinco minutos. Le respondo con un precio cerrado.',
  apretada: 'Con más de siete secciones, la barra superior queda apretada.',
  hecho: 'Briefing enviado. Le respondo a {correo}.',
  enviando: 'Enviando…',
  pendiente: `El buzón está pendiente de confirmación. Mientras tanto, escríbame a ${BUZON}.`,
  fallo: `No se pudo enviar. Descargue el briefing y mándelo a ${BUZON}.`,
  descargado: 'Briefing descargado.',
}
