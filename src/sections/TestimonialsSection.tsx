import { ChevronLeft, ChevronRight, MessageSquareQuote } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { Button } from '../components/ui/button'
import { SectionHeading } from '../components/shared/SectionHeading'
import { TESTIMONIALS } from '../constants/testimonials'
import { useBatchReveal } from '../hooks/useBatchReveal'
import { cn } from '../lib/utils'

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const reduced = usePrefersReducedMotion()
  useBatchReveal(sectionRef)
  const total = TESTIMONIALS.length
  const active = TESTIMONIALS[index]!

  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => {
      setIndex((v) => (v + 1) % total)
    }, 8000)
    return () => window.clearInterval(id)
  }, [reduced, total])

  const prev = () => setIndex((v) => (v - 1 + total) % total)
  const next = () => setIndex((v) => (v + 1) % total)

  return (
    <section
      ref={sectionRef}
      id="testimonios"
      className="relative border-t border-faint bg-carbon/35 py-24 sm:py-32"
      aria-labelledby="testimonios-heading"
    >
      <div className="container-vc">
        <SectionHeading
          titleId="testimonios-heading"
          eyebrow="Referencias"
          title="La voz de quienes confían su legado a nuestro criterio."
          icon={MessageSquareQuote}
        />

        <div
          className="relative mx-auto mt-16 max-w-4xl rounded-2xl border border-ivory/10 bg-pearl/95 p-8 sm:p-12"
          data-reveal
        >
          <blockquote
            key={active.id}
            className="font-display text-2xl leading-snug text-ivory sm:text-3xl"
          >
            «{active.quote}»
          </blockquote>
          <footer className="mt-10 flex flex-col gap-1 text-sm text-slate">
            <span className="font-medium text-gold">{active.author}</span>
            <span>
              {active.role}, {active.company}
            </span>
          </footer>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-2" role="tablist" aria-label="Testimonios">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  className={cn(
                    'h-2 w-8 rounded-full transition-colors',
                    i === index ? 'bg-gold' : 'bg-ivory/10 hover:bg-ivory/15',
                  )}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Testimonio anterior"
                onClick={prev}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Testimonio siguiente"
                onClick={next}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
