export type CaseResult = {
  id: string
  amount: string
  label: string
}

export const CASE_RESULTS: CaseResult[] = [
  { id: 'cr1', amount: '$ 420 millones', label: 'Incumplimiento de contrato' },
  { id: 'cr2', amount: '$ 185 millones', label: 'Conflicto entre socios' },
  { id: 'cr3', amount: '$ 95 millones', label: 'Cobranza ejecutiva' },
  { id: 'cr4', amount: '$ 310 millones', label: 'Daños por entrega defectuosa' },
]
