import { Quote } from 'lucide-react'
import { useRef } from 'react'

import { SectionHeading } from '../components/shared/SectionHeading'
import { FOUNDER_QUOTE, PHILOSOPHY_PILLARS } from '../constants/philosophy'
import { useBatchReveal } from '../hooks/useBatchReveal'

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null)
  useBatchReveal(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="filosofia"
      className="relative border-t border-faint py-24 sm:py-32"
      aria-labelledby="filosofia-heading"
    >
      <div className="container-vc">
        <SectionHeading
          titleId="filosofia-heading"
          eyebrow="Filosofía"
          title="Tres principios que gobiernan cada expediente."
          description="La excelencia legal no es acumulación de horas, sino criterio bajo presión. Nuestra cultura une la sobriedad británica con la precisión continental."
          icon={Quote}
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {PHILOSOPHY_PILLARS.map((pillar, i) => (
            <article
              key={pillar.id}
              data-reveal
              className="relative overflow-hidden rounded-2xl border border-faint bg-gradient-to-b from-pearl to-carbon/80 p-8"
            >
              <span className="font-display text-5xl text-gold/20">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-display text-2xl text-ivory">
                {pillar.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>

        <figure
          data-reveal
          className="relative mt-20 border border-gold/20 bg-carbon/60 p-10 sm:p-14"
        >
          <Quote className="absolute right-8 top-8 h-10 w-10 text-gold/25" />
          <blockquote className="max-w-4xl font-display text-2xl leading-snug text-ivory sm:text-3xl">
            «{FOUNDER_QUOTE.text}»
          </blockquote>
          <figcaption className="mt-8 text-sm text-slate">
            <span className="font-medium text-gold">{FOUNDER_QUOTE.author}</span>
            <span className="mx-2 text-gold/40">·</span>
            {FOUNDER_QUOTE.role}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
