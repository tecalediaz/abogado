import { CASE_RESULTS } from '../constants/caseResults'
import { SITE } from '../constants/site'

export function CaseResultsSection() {
  return (
    <section className="bg-vc-bg-alt py-16 sm:py-20">
      <div className="container-bb text-center">
        <p className="section-eyebrow">{SITE.tagline}</p>
        <h2 className="section-title mt-3">Resultados en casos comerciales</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-vc-muted">
          Montos ficticios para este sitio demo. Referencias anonimizadas.
        </p>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CASE_RESULTS.map((item) => (
            <li
              key={item.id}
              className="rounded-sm border border-vc-border bg-vc-card p-8 shadow-sm"
            >
              <p className="font-serif text-3xl font-bold text-vc-heading">
                {item.amount}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-vc-muted">
                {item.label}
              </p>
            </li>
          ))}
        </ul>

        <a href="#contacto" className="btn-primary mt-12 inline-block no-underline">
          Agendar consulta gratuita
        </a>
        <p className="mt-4 text-xs text-vc-muted">
          Sí: su consulta inicial es gratuita (ficticio en este demo).
        </p>
      </div>
    </section>
  )
}
