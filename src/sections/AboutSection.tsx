import { useRef } from 'react'

import { SectionHeading } from '../components/shared/SectionHeading'
import { SITE } from '../constants/site'
import { Landmark } from 'lucide-react'
import { useBatchReveal } from '../hooks/useBatchReveal'

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useBatchReveal(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="estudio"
      className="relative border-t border-faint py-24 sm:py-32"
      aria-labelledby="estudio-heading"
    >
      <div className="container-vc">
        <SectionHeading
          titleId="estudio-heading"
          eyebrow={`Desde ${SITE.founded} · ${SITE.city}, ${SITE.region}`}
          title="Un abogado, un criterio, cada expediente."
          description="Pilar Legal es un estudio unipersonal en Córdoba orientado a juicios comerciales. Atendemos empresas, comerciantes y profesionales con conflictos contractuales, societarios o de cobranza — con estrategia clara y contacto directo con quien litiga."
          icon={Landmark}
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div
            className="lg:col-span-5"
            data-reveal
          >
            <p className="font-display text-3xl leading-snug text-ivory sm:text-4xl">
              «{SITE.tagline}»
            </p>
          </div>
          <div className="space-y-8 border-l border-gold/15 pl-8 lg:col-span-7 lg:pl-12">
            {[
              {
                k: 'I',
                t: 'Integridad procesal',
                d: 'Sin sorpresas en facturación ni en la composición real del equipo.',
              },
              {
                k: 'II',
                t: 'Profundidad transaccional',
                d: 'Abogados que han cerrado operaciones, no solo memorandos teóricos.',
              },
              {
                k: 'III',
                t: 'Resiliencia reputacional',
                d: 'Cada entrega está pensada para resistir el escrutinio público y regulatorio.',
              },
            ].map((item) => (
              <article key={item.k} data-reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                  {item.k}
                </p>
                <h3 className="mt-2 font-display text-2xl text-ivory">
                  {item.t}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate">
                  {item.d}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
