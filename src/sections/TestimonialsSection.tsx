import { Stars } from '../components/shared/Stars'
import { TESTIMONIALS } from '../constants/testimonials'

export function TestimonialsSection() {
  return (
    <section id="testimonios" className="py-16 sm:py-20">
      <div className="container-bb">
        <p className="section-eyebrow text-center">Testimonios</p>
        <h2 className="section-title mt-3 text-center">
          Puede confiar en nuestros clientes
        </h2>

        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <li
              key={t.id}
              className="rounded-sm border border-vc-border bg-vc-card p-6 shadow-sm"
            >
              <Stars />
              <p className="mt-4 text-sm leading-relaxed text-vc-text">
                «{t.quote}»
              </p>
              <p className="mt-4 text-sm font-bold text-vc-heading">— {t.author}</p>
              <p className="text-xs text-vc-muted">
                {t.role}, {t.company}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
