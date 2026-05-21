import { Briefcase } from 'lucide-react'
import { useRef } from 'react'

import { Badge } from '../components/ui/badge'
import { ImagePlaceholder } from '../components/shared/ImagePlaceholder'
import { SectionHeading } from '../components/shared/SectionHeading'
import { CASE_STUDIES } from '../constants/cases'
import { useBatchReveal } from '../hooks/useBatchReveal'

export function CasesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useBatchReveal(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="casos"
      className="relative border-t border-faint bg-carbon/25 py-24 sm:py-32"
      aria-labelledby="casos-heading"
    >
      <div className="container-vc">
        <div data-reveal>
          <SectionHeading
            titleId="casos-heading"
            eyebrow="Referencias"
            title="Casos destacados bajo confidencialidad controlada."
            description="Los nombres de clientes y cifras exactas permanecen bajo acuerdos de confidencialidad. Las referencias siguientes han sido revisadas y autorizadas a alto nivel."
            icon={Briefcase}
          />
        </div>

        <div className="mt-16 flex flex-col gap-16">
          {CASE_STUDIES.map((c, index) => (
            <article
              key={c.id}
              data-reveal
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                <ImagePlaceholder
                  src={c.imageUrl}
                  alt={`Visual abstracto del caso ${c.title}`}
                  className="aspect-[16/10] w-full rounded-2xl"
                />
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <Badge variant="gold" className="mb-4">
                  {c.sector}
                </Badge>
                <h3 className="font-display text-3xl text-ivory sm:text-4xl">
                  {c.title}
                </h3>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate">
                  {c.jurisdiction}
                </p>
                <p className="mt-6 text-lg font-medium text-gold">{c.valueLabel}</p>
                <p className="mt-6 text-sm leading-relaxed text-slate">{c.summary}</p>
                <p className="mt-6 border-l border-gold/40 pl-5 text-sm italic leading-relaxed text-ivory/90">
                  Resultado: {c.outcome}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
