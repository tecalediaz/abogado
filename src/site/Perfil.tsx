import { perfil, site } from './content'

export function Perfil() {
  return (
    <section id="perfil" className="hairline-t scroll-mt-16">
      <div className="container-rb grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-12">
        {/* Retrato */}
        <div className="order-2 lg:order-1 lg:col-span-5" data-reveal>
          <div className="relative overflow-hidden border border-linea">
            <img
              src={perfil.retrato}
              alt={perfil.retratoAlt}
              className="duotono aspect-[3/4] w-full scale-110 object-cover"
              data-parallax
              loading="lazy"
            />
          </div>
          <figcaption className="mt-3 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-papel-dim">
            {site.nombreCompleto} — {site.ciudad}
          </figcaption>
        </div>

        {/* Bio y datos */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <p className="caratula" data-reveal>
            Perfil
          </p>
          <h2
            className="mt-5 font-display text-4xl font-medium leading-tight tracking-tight text-papel md:text-5xl"
            data-split
          >
            Quince años defendiendo la libertad de otros.
          </h2>

          <div className="mt-8 max-w-xl space-y-5 text-papel-dim" data-reveal>
            {perfil.bio.map((parrafo) => (
              <p key={parrafo.slice(0, 24)}>{parrafo}</p>
            ))}
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-px border border-linea bg-linea sm:grid-cols-3">
            {perfil.datos.map((dato, i) => (
              <div key={dato.etiqueta} className="bg-tinta p-6" data-reveal data-reveal-delay={i * 0.1}>
                <dd className="font-display text-4xl font-medium text-bronce-vivo">
                  {dato.valor}
                  <span className="text-2xl">{dato.sufijo}</span>
                </dd>
                <dt className="mt-2 text-sm text-papel-dim">{dato.etiqueta}</dt>
              </div>
            ))}
          </dl>

          <ul className="mt-12 max-w-xl" data-reveal>
            {perfil.formacion.map((item) => (
              <li
                key={item}
                className="hairline-t flex items-baseline gap-4 py-4 last:border-b last:border-linea"
              >
                <span className="font-mono text-xs text-bronce" aria-hidden>
                  §
                </span>
                <span className="text-[0.9375rem] text-papel">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
