/**
 * Contenido del sitio. Editar acá nombres, teléfonos, direcciones e imágenes.
 */

export const site = {
  nombre: 'Ramiro',
  apellido: 'Machton',
  nombreCompleto: 'Ramiro Machton',
  logo: '/logo-machton.png',
  favicon: '/favicon.png',
  titulo: 'Abogado penalista',
  ciudad: 'Viña del Mar, Chile',
  telefono: '+56 32 255 0134',
  telefonoHref: 'tel:+56322550134',
  whatsappHref: 'https://wa.me/56322550134',
  email: 'estudio@machton.cl',
  direccion: 'Av. Libertad 1348 — Of. 502, Viña del Mar',
  horario: 'Lun–Vie 08:30–18:00 · Urgencias las 24 hs',
  matricula: 'Colegio de Abogados de Valparaíso',
  disclaimer:
    'La información de este sitio tiene fines informativos y no constituye asesoramiento legal. El envío del formulario no crea relación abogado-cliente hasta su confirmación expresa por parte del estudio.',
} as const

export const nav = [
  { id: 'areas', label: 'Áreas' },
  { id: 'metodo', label: 'Método' },
  { id: 'perfil', label: 'Perfil' },
  { id: 'contacto', label: 'Contacto' },
] as const

export const hero = {
  caratula: 'Estudio jurídico penal — Viña del Mar, Chile',
  bajada:
    'Defensa penal con atención directa del abogado: desde la primera llamada a la comisaría hasta la sentencia firme.',
  guardia: 'Guardia de urgencias, las 24 horas',
  saludo: {
    audio: '/saludo-machton.mp3',
    etiqueta: 'Escuchar saludo del abogado',
    reproduciendo: 'Reproduciendo saludo…',
    pausar: 'Pausar saludo',
  },
  retrato: '/hero-machton.png',
  retratoAlt: 'Abogado en sala de audiencias con expediente',
} as const

export const areas = [
  {
    numero: 'I',
    nombre: 'Urgencias y detenciones',
    detalle:
      'Asistencia inmediata en comisarías, fiscalías y unidades de contención. La primera declaración define la causa: no declare sin abogado.',
  },
  {
    numero: 'II',
    nombre: 'Defensa en juicio oral',
    detalle:
      'Causas penales ante juzgados de garantía y tribunales orales en lo penal. Preparación de testigos, pericias y alegatos.',
  },
  {
    numero: 'III',
    nombre: 'Excarcelaciones y medidas alternativas',
    detalle:
      'Cese de prisión preventiva, prisión domiciliaria, salidas transitorias y libertad condicional. Presentaciones fundadas y seguimiento diario.',
  },
  {
    numero: 'IV',
    nombre: 'Delitos económicos',
    detalle:
      'Estafas, administración fraudulenta, delitos tributarios y lavado de activos. Trabajo conjunto con peritos contables.',
  },
  {
    numero: 'V',
    nombre: 'Recursos y casación',
    detalle:
      'Recursos de apelación, nulidad y revisión ante cortes de apelaciones y la Corte Suprema. Revisión técnica de sentencias condenatorias.',
  },
  {
    numero: 'VI',
    nombre: 'Querellas particulares',
    detalle:
      'Representación de víctimas y damnificados como querellantes: impulso de la investigación cuando la fiscalía no avanza.',
  },
] as const

export const metodo = {
  intro:
    'Una causa penal no admite improvisación. Así se trabaja en este estudio, desde la primera consulta hasta el archivo del expediente.',
  reglas: [
    {
      titulo: 'Atención directa',
      detalle:
        'Su causa la lleva el abogado que atiende el teléfono. Sin derivaciones a pasantes ni filtros de secretaría: usted habla siempre con quien lo defiende.',
    },
    {
      titulo: 'Estrategia por escrito',
      detalle:
        'Antes de mover el expediente, recibe un plan de defensa por escrito: hipótesis, prueba a producir, plazos y honorarios. Sabe qué se hace y por qué.',
    },
    {
      titulo: 'Información constante',
      detalle:
        'Cada resolución, audiencia o novedad procesal se le informa el mismo día. Una causa penal se sobrelleva mejor cuando no hay silencio.',
    },
  ],
} as const

export const perfil = {
  bio: [
    'Abogado por la Universidad de Valparaíso, con posgrado en Derecho Penal y Procesal Penal. Ejerce la defensa penal desde 2011, primero en la relatoría de un tribunal oral en lo penal y desde 2014 al frente de su propio estudio en Viña del Mar.',
    'Defendió causas de flagrancia, delitos económicos complejos y juicios orales en Viña del Mar y la región de Valparaíso. Su criterio: ninguna causa es menor cuando lo que está en juego es la libertad.',
  ],
  datos: [
    { valor: '15', sufijo: ' años', etiqueta: 'de ejercicio en el fuero penal' },
    { valor: '400', sufijo: '+', etiqueta: 'causas defendidas' },
    { valor: '24', sufijo: ' hs', etiqueta: 'guardia de urgencias, todo el año' },
  ],
  formacion: [
    'Abogado — Universidad de Valparaíso',
    'Posgrado en Derecho Penal y Procesal Penal',
    'Colegio de Abogados de Valparaíso',
  ],
  retrato: '/perfil-machton.png',
  retratoAlt: 'Ramiro Machton en su estudio',
} as const

export const contacto = {
  intro:
    'Si hay una detención en curso, llame ahora: la guardia atiende las 24 horas. Para consultas sin urgencia, escriba y recibirá respuesta en el día.',
  formulario: {
    titulo: 'Consultas sin urgencia',
    subtitulo: 'Respuesta en el día hábil. Sus datos se tratan de forma confidencial.',
    privacidad:
      'Acepto que mis datos sean utilizados para responder esta consulta, conforme a la política de confidencialidad del estudio.',
    enviando: 'Enviando consulta…',
    enviar: 'Enviar consulta',
  },
  modal: {
    etiqueta: 'Confirmación',
    titulo: 'Consulta enviada correctamente',
    cuerpo:
      'Gracias, {nombre}. Recibimos su mensaje y nos comunicaremos con usted a la brevedad al teléfono indicado.',
    cuerpoSinNombre:
      'Recibimos su mensaje y nos comunicaremos con usted a la brevedad al teléfono indicado.',
    nota: 'Si la situación es urgente, llame directamente a la guardia las 24 horas.',
    cerrar: 'Entendido',
  },
  errores: {
    nombre: 'Ingrese su nombre y apellido.',
    telefono: 'Ingrese un teléfono de contacto válido.',
    correo: 'Ingrese un correo electrónico válido.',
    mensaje: 'Describa su situación con al menos 20 caracteres.',
    privacidad: 'Debe aceptar el tratamiento de datos para continuar.',
    general: 'Revise los campos marcados antes de enviar.',
  },
} as const
