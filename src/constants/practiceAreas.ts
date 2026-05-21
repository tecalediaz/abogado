import type { PracticeArea } from '../types'

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'litigio',
    title: 'Juicios comerciales',
    shortDescription:
      'Incumplimientos contractuales, daños y perjuicios, responsabilidad entre socios y conflictos entre proveedores y clientes.',
    longDescription:
      'Representación integral ante tribunales civiles y comerciales de Córdoba y el interior: redacción de demandas y contestaciones, medidas cautelares, pericias contables, audiencias y ejecución de sentencias. Trabajamos con una tesis clara desde el primer escrito.',
    icon: 'gavel',
  },
  {
    id: 'contratos',
    title: 'Contratos y prevención',
    shortDescription:
      'Redacción, revisión y renegociación de contratos comerciales antes de que el conflicto escale.',
    longDescription:
      'Contratos de suministro, distribución, prestación de servicios, alquileres comerciales y acuerdos entre socios. Identificamos cláusulas de riesgo, plazos, garantías y mecanismos de resolución de disputas adaptados al mercado local.',
    icon: 'merge',
  },
  {
    id: 'cobranzas',
    title: 'Cobranzas y ejecuciones',
    shortDescription:
      'Gestión de deuda comercial, títulos ejecutivos, mediación prejudicial y ejecución de laudos.',
    longDescription:
      'Estrategias de cobro extrajudicial y judicial: cartas documento, medidas prejudiciales, juicios ejecutivos y seguimiento de embargos. Priorizamos recuperar el crédito con costos previsibles y plazos realistas.',
    icon: 'trending-up',
  },
]
