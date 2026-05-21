import { useEffect, useState } from 'react'

import { Stars } from '../components/shared/Stars'
import { REVIEWS } from '../constants/reviews'
import { SITE } from '../constants/site'

export function HeroSection() {
  const [reviewIndex, setReviewIndex] = useState(0)
  const review = REVIEWS[reviewIndex]
  const phoneHref = `tel:${SITE.phone.replace(/\s/g, '')}`

  useEffect(() => {
    const id = setInterval(() => {
      setReviewIndex((i) => (i + 1) % REVIEWS.length)
    }, 6000)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="inicio"
      className="relative min-h-[min(85vh,720px)] overflow-hidden"
      aria-labelledby="hero-title"
    >
      <img
        src={SITE.heroImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/40" />

      <div className="container-bb relative flex min-h-[min(85vh,720px)] flex-col justify-end pb-12 pt-24 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="max-w-lg">
          <div
            key={review.id}
            className="rounded-sm bg-black/55 p-5 text-white backdrop-blur-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-vc-accent-muted text-sm font-bold text-white">
                {review.initial}
              </span>
              <div>
                <Stars />
                <p className="text-xs text-white/80">Reseña de {review.author}</p>
              </div>
            </div>
            <p className="mt-3 font-serif text-lg italic leading-snug">
              «{review.quote}»
            </p>
          </div>

          <h1
            id="hero-title"
            className="mt-8 font-serif text-4xl font-normal text-white sm:text-5xl lg:text-6xl"
          >
            Abogado de {SITE.practiceLabel} en {SITE.city}
          </h1>

          <a
            href="#contacto"
            className="btn-primary mt-8 inline-block no-underline"
          >
            {SITE.ctaPrimary}
          </a>
        </div>

        <div
          className="mt-8 flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border-4 border-vc-accent bg-vc-accent text-center text-vc-on-accent lg:mt-0 lg:mb-8"
          aria-label="Sin honorarios si no hay resultado, ficticio"
        >
          <span className="text-[9px] font-bold uppercase leading-tight">
            Sin costos
          </span>
          <span className="text-[9px] font-bold uppercase leading-tight">
            si no hay
          </span>
          <span className="font-serif text-xl font-bold">resultado</span>
          <span className="text-[8px] uppercase">(demo)</span>
        </div>
      </div>

      <a
        href={phoneHref}
        className="fixed bottom-6 right-6 z-40 hidden rounded-full bg-vc-primary px-5 py-3 text-sm font-bold text-vc-on-primary shadow-lg no-underline transition hover:bg-vc-primary-hover sm:inline-flex"
      >
        {SITE.phoneDisplay}
      </a>
    </section>
  )
}
