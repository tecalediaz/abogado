import { Stars } from '../components/shared/Stars'
import { WHY_CHOOSE } from '../constants/whyChoose'

export function WhyChooseSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-bb">
        <h2 className="section-title">{WHY_CHOOSE.title}</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-vc-muted">
          {WHY_CHOOSE.subtitle}
        </p>

        <ol className="mt-10 list-decimal space-y-4 pl-5 text-sm leading-relaxed text-vc-text">
          {WHY_CHOOSE.reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ol>

        <blockquote className="mt-12 border-l-4 border-vc-accent bg-vc-bg-alt p-6">
          <Stars className="mb-2" />
          <p className="font-serif text-lg italic text-vc-text">
            «{WHY_CHOOSE.quote.text}»
          </p>
          <footer className="mt-3 text-sm font-semibold text-vc-muted">
            — {WHY_CHOOSE.quote.author}
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
