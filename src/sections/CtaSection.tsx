import { Sparkles } from 'lucide-react'
import { useRef } from 'react'

import { MagneticButton } from '../components/shared/MagneticButton'
import { useBatchReveal } from '../hooks/useBatchReveal'
import { useSmoothScrollTo } from '../hooks/useSmoothScrollTo'

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const scrollTo = useSmoothScrollTo()
  useBatchReveal(sectionRef)

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative border-y border-gold/30 bg-gradient-to-r from-carbon-raised/60 via-pearl to-carbon-raised/60 py-20 sm:py-28"
      aria-labelledby="cta-heading"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]">
        <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-gold blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-gold blur-[90px]" />
      </div>
      <div className="container-vc relative text-center">
        <Sparkles
          className="mx-auto h-6 w-6 text-gold"
          aria-hidden
        />
        <h2
          id="cta-heading"
          className="mt-6 font-display text-4xl text-ivory sm:text-5xl"
        >
          Reserve una audiencia confidencial con un socio.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-slate sm:text-base">
          Evaluamos encargos selectos donde nuestra experiencia transaccional o
          contenciosa aporte un margen real de valor. Respuesta inicial en 48
          horas hábiles.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <MagneticButton size="lg" onClick={() => scrollTo('#contacto')}>
            Iniciar conversación
          </MagneticButton>
          <MagneticButton
            size="lg"
            variant="goldOutline"
            onClick={() => scrollTo('#areas')}
          >
            Explorar prácticas
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
