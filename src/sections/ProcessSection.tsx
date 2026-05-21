import { ListOrdered } from 'lucide-react'
import { useRef } from 'react'

import { SectionHeading } from '../components/shared/SectionHeading'
import { PROCESS_STEPS } from '../constants/process'
import { useBatchReveal } from '../hooks/useBatchReveal'

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useBatchReveal(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="proceso"
      className="relative border-t border-faint py-24 sm:py-32"
      aria-labelledby="proceso-heading"
    >
      <div className="container-vc">
        <SectionHeading
          titleId="proceso-heading"
          eyebrow="Metodología"
          title="Proceso de trabajo transparente y sin sorpresas."
          description="Desde el primer contacto hasta el cierre, cada hito tiene un responsable único y un calendario compartido con el cliente."
          icon={ListOrdered}
        />

        <ol className="relative mx-auto mt-20 max-w-3xl space-y-12 border-l border-gold/25 pl-10 sm:pl-14">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.id} data-reveal className="relative">
              <span className="absolute -left-[2.125rem] top-1 flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-pearl font-display text-sm text-gold sm:-left-[2.625rem] sm:h-10 sm:w-10">
                {i + 1}
              </span>
              <h3 className="font-display text-2xl text-ivory">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
