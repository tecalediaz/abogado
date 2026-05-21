import type { ProcessStep } from '../types'

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'p1',
    title: 'Paso 1: Buscar un abogado',
    description:
      'Un abogado comercial puede evaluar si su reclamo es viable. Evite quien cobre solo por reunirse: tiene derecho a una consulta inicial gratuita (ficticio en este demo).',
  },
  {
    id: 'p2',
    title: 'Paso 2: Reunión y contratación',
    description:
      'Elija con cuidado: trae contratos, facturas y mails relevantes. Desconfíe de promesas rápidas sin leer su documentación.',
  },
  {
    id: 'p3',
    title: 'Paso 3: Investigación del caso',
    description:
      'Se analiza la prueba, se contacta a la contraparte o su abogado y se le informa de cada novedad procesal.',
  },
  {
    id: 'p4',
    title: 'Paso 4: Negociación o acuerdo',
    description:
      'Muchos conflictos se resuelven antes del juicio. Usted decide si acepta una propuesta; la abogada asesora con criterio.',
  },
  {
    id: 'p5',
    title: 'Paso 5: Preparación del juicio',
    description:
      'Si no hay acuerdo, se presenta la demanda y se tramitan prueba, pericias y audiencias.',
  },
  {
    id: 'p6',
    title: 'Paso 6: Juicio y sentencia',
    description:
      'Comparecencias, alegatos y decisión del tribunal. Siempre puede explorarse mediación.',
  },
  {
    id: 'p7',
    title: 'Paso 7: Ejecución y cierre',
    description:
      'Cobro de sentencia, acuerdos homologados y cierre del expediente con informe final.',
  },
]
