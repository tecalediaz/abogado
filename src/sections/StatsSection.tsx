import { BarChart3 } from 'lucide-react'
import { useRef } from 'react'

import { SectionHeading } from '../components/shared/SectionHeading'
import { StatCounter } from '../components/shared/StatCounter'
import { STATS } from '../constants/stats'
import { useBatchReveal } from '../hooks/useBatchReveal'

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useBatchReveal(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="indicadores"
      className="relative border-t border-faint py-24 sm:py-32"
      aria-labelledby="indicadores-heading"
    >
      <div className="container-vc">
        <SectionHeading
          reveal={false}
          titleId="indicadores-heading"
          eyebrow="Indicadores"
          title="Cifras que reflejan confianza institucional."
          description="Datos agregados y anonimizados de nuestra actividad reciente. Los importes de transacciones incluyen operaciones conjuntas con firmas aliadas bajo joint arrangements."
          icon={BarChart3}
        />

        <div className="mt-16 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.id} data-reveal className="h-full min-h-0">
              <StatCounter stat={stat} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
