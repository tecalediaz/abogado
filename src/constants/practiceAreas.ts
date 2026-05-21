import type { PracticeArea } from '../types'

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'incumplimiento',
    title: 'Incumplimiento de contratos',
    shortDescription:
      'Entregas tardías, facturación indebida, incumplimiento de exclusividad o garantías.',
    longDescription:
      'Representamos a compradores, distribuidores y prestadores de servicios en reclamos por incumplimiento. Trabajamos daños emergentes, lucro cesante y medidas cautelares cuando hace falta frenar un perjuicio inmediato.',
    icon: 'gavel',
  },
  {
    id: 'societario',
    title: 'Conflictos entre socios',
    shortDescription:
      'Rendición de cuentas, exclusiones, disolución y salidas de socios.',
    longDescription:
      'Asesoramos en disputas internas de sociedades comerciales: bloqueo de decisiones, retiro de utilidades, responsabilidad de administradores y disolución ordenada.',
    icon: 'merge',
  },
  {
    id: 'cobranza',
    title: 'Cobranzas y ejecuciones',
    shortDescription:
      'Pagarés, cheques, facturas impagas y ejecución de sentencias.',
    longDescription:
      'Gestión prejudicial y juicios ejecutivos, embargos y seguimiento hasta el cobro efectivo. Presupuesto claro por etapa.',
    icon: 'trending-up',
  },
  {
    id: 'consumo-b2b',
    title: 'Relaciones comerciales B2B',
    shortDescription:
      'Conflictos con proveedores, franquicias, agencias y contratos de distribución.',
    longDescription:
      'Defensa y reclamo entre empresas en relaciones de consumo intermediado o contratos de adhesión revisados en sede comercial.',
    icon: 'shield-check',
  },
]
