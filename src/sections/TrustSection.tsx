import { TRUST_BLOCKS, TRUST_TAGLINE } from '../constants/trust'
import { SITE } from '../constants/site'

export function TrustSection() {
  return (
    <section className="border-b border-vc-border py-16 sm:py-20" id="confianza">
      <div className="container-bb">
        <p className="section-eyebrow">{TRUST_TAGLINE}</p>
        <h2 className="section-title mt-3">
          ¿Qué le convencería de confiar en un abogado comercial en Córdoba?
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {TRUST_BLOCKS.map((block) => (
            <article key={block.id}>
              <h3 className="font-serif text-xl font-bold text-vc-heading">
                {block.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-vc-muted">
                {block.body}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-12 max-w-3xl text-sm leading-relaxed text-vc-muted">
          Desde {SITE.founded} representamos a empresas y comerciantes cordobeses en
          conflictos contractuales y societarios. Cada cliente recibe trato
          directo con la abogada titular.
        </p>
      </div>
    </section>
  )
}
