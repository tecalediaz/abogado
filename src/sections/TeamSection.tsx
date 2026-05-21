import { Users } from 'lucide-react'
import { useRef } from 'react'

import { ImagePlaceholder } from '../components/shared/ImagePlaceholder'
import { SectionHeading } from '../components/shared/SectionHeading'
import { TEAM } from '../constants/team'
import { useBatchReveal } from '../hooks/useBatchReveal'

export function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null)
  useBatchReveal(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="equipo"
      className="relative border-t border-faint bg-carbon/30 py-24 sm:py-32"
      aria-labelledby="equipo-heading"
    >
      <div className="container-vc">
        <SectionHeading
          titleId="equipo-heading"
          eyebrow="Equipo"
          title="Socios y socias que firman lo que estrategian."
          description="Un núcleo permanente en cada sede, reforzado por of counsel especializados. Perfiles bilingües, formación en common law y civil law, y experiencia previa en reguladores y banca de inversión."
          icon={Users}
        />

        <ul className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member) => (
            <li key={member.id} data-reveal>
              <article className="group flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <ImagePlaceholder
                    src={member.imageUrl}
                    alt={`Retrato de ${member.name}`}
                    className="h-full w-full rounded-xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ivory/90 via-ivory/20 to-transparent opacity-90 transition group-hover:opacity-95" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-display text-xl text-pearl">{member.name}</h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.12em] text-gold">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate">{member.bio}</p>
                <ul className="mt-4 space-y-1 text-xs text-slate/90">
                  {member.credentials.map((c) => (
                    <li key={c}>· {c}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
