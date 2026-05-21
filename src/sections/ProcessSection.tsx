import { PROCESS_STEPS } from '../constants/process'

export function ProcessSection() {
  return (
    <section className="border-y border-vc-border bg-vc-bg-alt py-16 sm:py-20">
      <div className="container-bb">
        <h2 className="section-title">
          ¿Qué puede esperar de un juicio comercial?
        </h2>
        <p className="mt-4 max-w-3xl text-sm text-vc-muted">
          Es importante evaluar bien al estudio que contrata. Estas son las etapas
          habituales de un conflicto comercial en Argentina (resumen educativo).
        </p>

        <ol className="mt-12 space-y-6">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.id}
              className="rounded-sm border border-vc-border bg-vc-card p-6 shadow-sm"
            >
              <h3 className="font-serif text-lg font-bold text-vc-heading">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-vc-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
