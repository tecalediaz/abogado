import { History } from 'lucide-react'
import { useRef } from 'react'

import { SectionHeading } from '../components/shared/SectionHeading'
import { FIRM_TIMELINE } from '../constants/timeline'
import { useBatchReveal } from '../hooks/useBatchReveal'

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useBatchReveal(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="historia"
      className="relative border-t border-faint py-24 sm:py-32"
      aria-labelledby="historia-heading"
    >
      <div className="container-vc">
        <SectionHeading
          titleId="historia-heading"
          eyebrow="Trayectoria"
          title="Cuatro décadas construyendo estándares, no titulares."
          description="Una línea de tiempo resumida de hitos institucionales. La historia completa está disponible para clientes en nuestro dossier corporativo privado."
          icon={History}
        />

        <div className="relative mx-auto mt-20 max-w-4xl">
          <div
            className="absolute left-[7px] top-0 hidden h-full w-px bg-gradient-to-b from-gold/60 via-gold/20 to-transparent sm:block"
            aria-hidden
          />
          <ul className="space-y-12 sm:space-y-16">
            {FIRM_TIMELINE.map((ev) => (
              <li
                key={ev.id}
                data-reveal
                className="relative sm:pl-14"
              >
                <span className="absolute left-0 top-1 hidden h-3 w-3 rounded-full border border-gold bg-pearl sm:block" />
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                  {ev.year}
                </p>
                <h3 className="mt-2 font-display text-2xl text-ivory sm:text-3xl">
                  {ev.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate">
                  {ev.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
