import { hero, site } from './content'

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-niebla">
      <div className="container-mv grid items-center gap-12 py-16 md:grid-cols-12 md:gap-10 md:py-24 lg:py-28">
        <div className="md:col-span-7">
          <p className="copete">{hero.copete}</p>
          <h1 className="mt-5 max-w-xl font-serif text-[clamp(2.35rem,6vw,4.35rem)] font-medium leading-[1.05] tracking-[-0.03em] text-marino">
            {hero.titulo}
          </h1>
          <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-carbon-suave">
            {hero.bajada}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={site.telefonoHref} className="btn-urgencia">
              {hero.ctaUrgencia}
            </a>
            <a href="#contacto" className="btn-contorno">
              {hero.ctaConsulta}
            </a>
          </div>
        </div>

        <figure className="relative md:col-span-5">
          <div className="absolute -inset-3 border border-piedra md:-inset-4" aria-hidden />
          <img
            src={hero.retrato}
            alt={hero.retratoAlt}
            className="relative z-10 aspect-[4/5] w-full object-cover object-[center_12%]"
            width={720}
            height={900}
            fetchPriority="high"
          />
          <figcaption className="relative z-10 mt-4 text-[0.8125rem] tracking-[0.04em] text-gris">
            {hero.pieFoto}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
