import type { ProcessStep } from '../types'

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'p1',
    title: 'Consulta y diagnóstico',
    description:
      'Análisis de contratos, antecedentes y urgencias (prescripción, medidas cautelares). Presupuesto ficticio por escrito con alcance y etapas.',
  },
  {
    id: 'p2',
    title: 'Estrategia y vía elegida',
    description:
      'Definimos si conviene negociar, mediar o demandar. Armamos la narrativa probatoria y el calendario procesal estimado.',
  },
  {
    id: 'p3',
    title: 'Actuación judicial',
    description:
      'Presentación de escritos, seguimiento de pericias, audiencias y contradicción de la defensa adversa.',
  },
  {
    id: 'p4',
    title: 'Ejecución y cierre',
    description:
      'Sentencia, homologación de acuerdos, ejecución de condena o cobro de laudo. Informe final al cliente.',
  },
]
