import { useGSAP } from '@gsap/react'
import { useRef } from 'react'

import { runHeroIntro } from '../animations/heroTimeline'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { MagneticButton } from '../components/shared/MagneticButton'
import { SITE } from '../constants/site'
import { useSmoothScrollTo } from '../hooks/useSmoothScrollTo'
export function HeroSection() {
  const root = useRef<HTMLElement>(null)
  const reduced = usePrefersReducedMotion()
  const scrollTo = useSmoothScrollTo()

  useGSAP(
    () => {
      const cleanup = runHeroIntro(root.current, reduced)
      return typeof cleanup === 'function' ? cleanup : undefined
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <section
      ref={root}
      id="inicio"
      className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40"
      aria-labelledby="hero-title"
    >
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-1/4 top-0 h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full bg-gold/10 blur-[120px]"
          data-hero-orb
        />
        <div
          className="absolute -right-1/4 bottom-0 h-[min(60vw,480px)] w-[min(60vw,480px)] rounded-full bg-gold/5 blur-[100px]"
          data-hero-orb
        />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.07]"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <defs>
            <pattern
              id="legalGrid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M48 0H0V48"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-gold"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#legalGrid)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/70 to-transparent" />
      </div>

      <div className="container-vc relative">
        <div className="max-w-5xl overflow-hidden">
          <h1
            id="hero-title"
            className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-medium leading-[0.95] tracking-tight text-ivory"
          >
            <span className="block overflow-hidden">
              <span className="block" data-hero-line>
                Cuando el negocio entra en conflicto
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="mt-2 block text-gold/95" data-hero-line>
                con precisión absoluta.
              </span>
            </span>
          </h1>
        </div>

        <p
          className="mt-8 max-w-xl text-base leading-relaxed text-slate sm:text-lg"
          data-hero-sub
        >
          {SITE.description}
        </p>

        <div
          className="mt-10 flex flex-wrap items-center gap-4"
          data-hero-cta
        >
          <MagneticButton
            size="lg"
            onClick={() => scrollTo('#contacto')}
          >
            Agendar consulta
          </MagneticButton>
          <MagneticButton
            size="lg"
            variant="goldOutline"
            onClick={() => scrollTo('#casos')}
          >
            Ver casos destacados
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
