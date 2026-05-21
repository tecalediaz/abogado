import type { CaseStudy } from '../types'

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'c1',
    title: 'Incumplimiento de contrato de distribución',
    sector: 'Comercio mayorista',
    jurisdiction: 'Cámara Comercial · Córdoba',
    valueLabel: 'Reclamo $ 420 millones (ficticio)',
    summary:
      'Representamos a una distribuidora regional frente al incumplimiento de entregas y facturación duplicada por parte de un proveedor nacional. Se discutieron daños emergentes y lucro cesante.',
    outcome:
      'Sentencia favorable con reducción parcial de la condena por un cruce de facturas; acuerdo de pago en cuotas sobre el saldo ejecutado.',
    imageUrl:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80',
  },
  {
    id: 'c2',
    title: 'Disolución de sociedad y cuentas de administración',
    sector: 'Sociedad comercial',
    jurisdiction: 'Trib. Comercial Nº 5 · Córdoba',
    valueLabel: 'Controversia societaria (ficticio)',
    summary:
      'Defensa de socio minoritario en sociedad de servicios: pedido de rendición de cuentas, exclusión de libros y distribución de utilidades retenidas.',
    outcome:
      'Homologación de liquidación parcial y fijación de indemnización por retención indebida de dividendos; disolución anticipada sin recursos de la contraparte.',
    imageUrl:
      'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80',
  },
  {
    id: 'c3',
    title: 'Ejecución de pagarés y medidas cautelares',
    sector: 'Crédito comercial',
    jurisdiction: 'Juzgado de Primera Instancia · Córdoba',
    valueLabel: 'Cartera $ 85 millones (ficticio)',
    summary:
      'Juicio ejecutivo por cartera de pagarés de una empresa de logística contra deudores morosos, con pedido de inhibición general y embargo preventivo de cuentas.',
    outcome:
      'Ejecución total en dos de tres deudores en menos de 14 meses; tercero acordó refinanciación con garantía prendaria.',
    imageUrl:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
  },
]
