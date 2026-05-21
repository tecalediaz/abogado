import type { FaqItem } from '../types'

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'f1',
    question: '¿Cómo sé si tengo un juicio comercial viable?',
    answer:
      'En la consulta gratuita (ficticia) revisamos contratos, facturas y plazos. Le indicamos probabilidades, costos estimados y alternativas extrajudiciales.',
  },
  {
    id: 'f2',
    question: '¿Cuánto tiempo tengo para reclamar?',
    answer:
      'Depende del tipo de acción y del contrato. Por eso es importante no demorar la consulta: algunos plazos son cortos.',
  },
  {
    id: 'f3',
    question: '¿Cuánto cuesta un juicio comercial?',
    answer:
      'Consulta inicial ficticia desde $ 85.000 ARS. Juicios por etapas desde $ 450.000 ARS más gastos judiciales. Siempre presupuesto escrito antes de avanzar.',
  },
  {
    id: 'f4',
    question: '¿Atienden solo en Córdoba capital?',
    answer:
      'Principalmente Córdoba capital e interior. En otras provincias evaluamos alianzas con colegas de confianza.',
  },
  {
    id: 'f5',
    question: '¿Cobran solo si ganan?',
    answer:
      'En este demo mostramos un modelo mixto: honorarios por etapas y, en algunos casos, porcentaje sobre lo recuperado. Se acuerda por escrito.',
  },
]
