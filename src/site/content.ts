/**
 * Contenido del sitio. Editar acá nombres, teléfonos, direcciones e imágenes.
 */

export const site = {
  nombre: 'Ramiro',
  apellido: 'Machton',
  nombreCompleto: 'Ramiro Machton',
  firma: 'Machton',
  firmaLegal: 'Machton — Estudio Jurídico Penal',
  logo: '/logo-machton.png',
  favicon: '/favicon.png',
  titulo: 'Abogado penalista',
  ciudad: 'Valparaíso, Chile',
  telefono: '+56 32 221 3847',
  telefonoHref: 'tel:+56322213847',
  whatsapp: '+56 9 7618 4520',
  whatsappHref: 'https://wa.me/56976184520',
  email: 'contacto@machton.cl',
  direccion: 'Cochrane 743, of. 405, Valparaíso',
  direccionCorta: 'Cochrane 743 · Plaza Justicia',
  horario: 'Lun–Vie 9:00–18:00',
  urgencias: 'Urgencias las 24 horas',
  matricula: 'Colegio de Abogados de Valparaíso',
  mapaEmbed:
    'https://www.openstreetmap.org/export/embed.html?bbox=-71.6335%2C-33.0418%2C-71.6245%2C-33.0368&layer=mapnik&marker=-33.0393%2C-71.6289',
  mapaHref: 'https://www.openstreetmap.org/?mlat=-33.0393&mlon=-71.6289#map=17/-33.0393/-71.6289',
  disclaimer:
    'La información de este sitio tiene fines informativos y no constituye asesoramiento legal. El envío del formulario no crea relación abogado-cliente hasta su confirmación expresa por parte del estudio.',
} as const

export const nav = [
  { id: 'proceso', label: 'El proceso' },
  { id: 'areas', label: 'Práctica penal' },
  { id: 'abogado', label: 'El abogado' },
  { id: 'orientacion', label: 'Orientación' },
  { id: 'contacto', label: 'Contacto' },
] as const

export const barraUrgencia = {
  texto: 'Detención en curso — atención inmediata',
  llamar: 'Llamar',
  whatsapp: 'WhatsApp',
} as const

export const hero = {
  copete: 'Estudio jurídico penal · Valparaíso',
  titulo: 'Defensa penal desde la detención hasta el juicio.',
  bajada:
    'Atención directa del abogado, a pasos de la Corte de Apelaciones. Si hay una detención en curso, llame ahora.',
  ctaUrgencia: 'Llamar ahora',
  ctaConsulta: 'Consultar',
  retrato: '/perfil-machton.png',
  retratoAlt: 'Ramiro Machton en su estudio de Valparaíso',
  pieFoto: 'Ramiro Machton · Cochrane 743',
} as const

export const proceso = {
  copete: 'Cómo se trabaja',
  titulo: 'El proceso penal tiene un orden. El estudio también.',
  bajada:
    'Cada etapa pide una decisión distinta. El estudio acompaña desde la comisaría hasta la sentencia, sin derivar la causa a un turno.',
  etapas: [
    {
      n: '01',
      nombre: 'Detención',
      detalle:
        'Flagrancia y primeras horas. Asistencia en comisaría y en la unidad: la declaración prematura suele definir la causa.',
    },
    {
      n: '02',
      nombre: 'Control de detención',
      detalle:
        'Legalidad de la detención, derechos del imputado y primera declaración ante el juez de garantía. No declare sin abogado.',
    },
    {
      n: '03',
      nombre: 'Formalización y cautelares',
      detalle:
        'Formalización, prisión preventiva o su cese, y la estrategia de la investigación mientras corre el plazo.',
    },
    {
      n: '04',
      nombre: 'Juicio y recursos',
      detalle:
        'Juicio oral, salidas alternativas y recursos de nulidad o apelación ante la Corte de Valparaíso y la Corte Suprema.',
    },
  ],
} as const

export const lugar = {
  copete: 'El estudio',
  titulo: 'A pasos de Plaza Justicia',
  texto:
    'El estudio está en Cochrane, en el eje de tribunales del Barrio Puerto. La Corte de Apelaciones queda a una cuadra: las audiencias no se improvisan desde otro barrio.',
  imagen: '/valparaiso-corte.jpg',
  imagenAlt: 'Frontis de la Corte de Apelaciones de Valparaíso',
} as const

export const areas = {
  copete: 'Un solo fuero',
  titulo: 'Práctica penal, de punta a punta',
  bajada:
    'El estudio no es full-service. Toda la práctica está en el fuero penal, en Valparaíso y la región.',
  items: [
    {
      nombre: 'Urgencias y detenciones',
      detalle:
        'Asistencia inmediata en comisarías, fiscalías y unidades de contención. La primera declaración se prepara, no se improvisa.',
    },
    {
      nombre: 'Prisión preventiva',
      detalle:
        'Oposición al internamiento, cese y sustitución por medidas menos gravosas. Presentaciones fundadas y seguimiento de la audiencia.',
    },
    {
      nombre: 'Juicio oral',
      detalle:
        'Causas ante juzgados de garantía y tribunales orales en lo penal. Teoría del caso, prueba y alegatos.',
    },
    {
      nombre: 'Delitos económicos',
      detalle:
        'Estafas, administración desleal, delitos tributarios y lavado de activos. Trabajo conjunto con peritos cuando el expediente lo exige.',
    },
    {
      nombre: 'Recursos',
      detalle:
        'Nulidad, apelación y revisión ante la Corte de Apelaciones de Valparaíso y la Corte Suprema.',
    },
    {
      nombre: 'Querellas',
      detalle:
        'Representación de víctimas y damnificados cuando hay que impulsar la investigación.',
    },
  ],
} as const

export const abogado = {
  copete: 'El abogado',
  titulo: 'Ramiro Machton',
  cargo: 'Abogado penalista',
  bio: [
    'Abogado por la Universidad de Valparaíso (2017), con diplomado en Derecho Penal y Procesal Penal. Ejerció en la Defensoría Penal Pública de Valparaíso antes de abrir su estudio en 2022.',
    'Atiende cada causa personalmente: urgencias, audiencias de garantía y juicios orales en la región. El criterio es el mismo en una flagrancia y en un juicio oral: lo que está en juego es la libertad.',
  ],
  linea: [
    { anio: '2017', hecho: 'Título de abogado, Universidad de Valparaíso' },
    { anio: '2018', hecho: 'Diplomado en Derecho Penal y Procesal Penal' },
    { anio: '2018–21', hecho: 'Defensoría Penal Pública, Valparaíso' },
    { anio: '2022', hecho: 'Apertura del estudio en Cochrane' },
  ],
  colegio: 'Colegio de Abogados de Valparaíso',
  retrato: '/perfil-machton.png',
  retratoAlt: 'Ramiro Machton en su estudio',
  cta: 'Escribir al estudio',
} as const

export const orientacion = {
  copete: 'Para la familia',
  titulo: 'Qué hacer en las primeras horas',
  bajada:
    'Dos notas de orientación. No reemplazan asesoría: sirven para no perder tiempo cuando el reloj ya corre.',
  items: [
    {
      titulo: 'Por qué no declarar sin abogado',
      bajada:
        'En las primeras horas el imputado tiene derecho a guardar silencio y a defensa técnica. Una declaración sin abogado suele quedar en el expediente y condiciona todo lo que sigue.',
      fecha: '4 de septiembre de 2026',
      imagen: '/valparaiso-plaza.jpg',
      imagenAlt: 'Plaza Sotomayor, Valparaíso',
    },
    {
      titulo: 'Qué se discute en la prisión preventiva',
      bajada:
        'La audiencia no es un trámite. Se discute peligro de fuga, obstaculización y riesgo para la víctima. Ahí se gana o se pierde la libertad mientras dura el proceso.',
      fecha: '18 de agosto de 2026',
      imagen: '/valparaiso-cerros.jpg',
      imagenAlt: 'Valparaíso visto desde Cerro Alegre',
    },
  ],
} as const

export const contacto = {
  copete: 'Contacto',
  titulo: 'Consulte su causa',
  intro:
    'Si hay una detención en curso, llame o escriba por WhatsApp. Para consultas sin urgencia, use el formulario: respuesta en el día hábil.',
  formulario: {
    titulo: 'Consultas sin urgencia',
    subtitulo: 'Respuesta en el día hábil. Los datos se tratan de forma confidencial.',
    privacidad:
      'Acepto que mis datos sean utilizados para responder esta consulta, conforme a la política de confidencialidad del estudio.',
    enviando: 'Enviando consulta…',
    enviar: 'Enviar consulta',
  },
  modal: {
    titulo: 'Página demo de un cliente real de tecAlediaz',
    cuerpo:
      'Llamar, WhatsApp y el formulario no contactan al estudio. Este sitio es una demostración del trabajo de tecAlediaz.',
    cta: 'tecalediaz.com',
    ctaHref: 'https://tecalediaz.com',
    cerrar: 'Entendido',
  },
  errores: {
    nombre: 'Ingrese su nombre y apellido.',
    telefono: 'Ingrese un teléfono de contacto válido.',
    correo: 'Ingrese un correo electrónico válido.',
    mensaje: 'Describa su situación con al menos 20 caracteres.',
    privacidad: 'Debe aceptar el tratamiento de datos para continuar.',
  },
} as const
