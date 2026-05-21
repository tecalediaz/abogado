import type { ProcessStep } from '../types'

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'p1',
    title: 'Diagnóstico y blindaje',
    description:
      'Mapeo de riesgos legales, regulatorios y reputacionales. Acuerdo de confidencialidad y definición de objetivos medibles.',
  },
  {
    id: 'p2',
    title: 'Estrategia y narrativa',
    description:
      'Diseño de la tesis jurídica y del relato para comité, regulador o contraparte. Simulacros de Q&A cuando el contexto lo exige.',
  },
  {
    id: 'p3',
    title: 'Ejecución documental',
    description:
      'Producción paralela de workstreams con control de versiones, checklist de cierre y responsables únicos por paquete.',
  },
  {
    id: 'p4',
    title: 'Cierre y post-cierre',
    description:
      'Coordinación de firma y filing, seguimiento de condiciones suspensivas y plan de integración legal a 90 días.',
  },
  {
    id: 'p5',
    title: 'Inteligencia continua',
    description:
      'Informes trimestrales de jurisprudencia y regulatorios relevantes para su sector, con sesiones de actualización opcionales.',
  },
]
