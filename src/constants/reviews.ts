export type ReviewSnippet = {
  id: string
  author: string
  initial: string
  quote: string
}

export const REVIEWS: ReviewSnippet[] = [
  {
    id: 'r1',
    author: 'M.S.',
    initial: 'M',
    quote: 'Recomiendo Pilar Legal sin dudar. El resultado superó lo que esperábamos.',
  },
  {
    id: 'r2',
    author: 'G.V.',
    initial: 'G',
    quote: 'Muy conformes con la representación. Trato cercano y profesional.',
  },
  {
    id: 'r3',
    author: 'R.G.',
    initial: 'R',
    quote: 'Desde el primer contacto me sentí acompañado como parte del estudio.',
  },
  {
    id: 'r4',
    author: 'A.H.',
    initial: 'A',
    quote: 'No podríamos estar más contentos con el servicio y el resultado.',
  },
  {
    id: 'r5',
    author: 'J.P.',
    initial: 'J',
    quote: 'Un equipo legal serio y preparado. Vale la pena llamarlos.',
  },
  {
    id: 'r6',
    author: 'T.Z.',
    initial: 'T',
    quote: 'Proceso claro y sin sorpresas en los honorarios. Muy recomendable.',
  },
]
