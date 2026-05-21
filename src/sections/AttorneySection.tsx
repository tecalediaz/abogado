import { Stars } from '../components/shared/Stars'
import { TEAM } from '../constants/team'

export function AttorneySection() {
  const attorney = TEAM[0]

  return (
    <section id="abogados" className="bg-vc-bg-alt py-16 sm:py-20">
      <div className="container-bb">
        <p className="section-eyebrow">Abogados</p>
        <h2 className="section-title mt-3">Nuestro equipo</h2>
        <p className="mt-4 text-sm text-vc-muted">
          Estudio unipersonal: usted trabaja directamente con la titular.
        </p>

        <article className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-[240px_1fr] md:items-start">
          <img
            src={attorney.imageUrl}
            alt={`Retrato de ${attorney.name}`}
            className="aspect-[4/5] w-full rounded-sm object-cover shadow-md"
          />
          <div>
            <Stars />
            <h3 className="mt-4 font-serif text-2xl font-bold text-vc-heading">
              {attorney.name}
            </h3>
            <p className="text-sm font-semibold uppercase tracking-wide text-vc-link">
              {attorney.role}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-vc-muted">
              {attorney.bio}
            </p>
            <ul className="mt-4 space-y-1 text-sm text-vc-muted">
              {attorney.credentials.map((c) => (
                <li key={c}>· {c}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  )
}
