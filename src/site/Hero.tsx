import { hero, site } from './content'
import { SaludoAudio } from './SaludoAudio'

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="container-rb grid min-h-svh grid-cols-1 items-end gap-10 pb-14 pt-32 lg:grid-cols-12 lg:gap-6 lg:pb-20">
        {/* Columna de texto */}
        <div className="lg:col-span-7">
          <p className="caratula" data-reveal>
            {hero.caratula}
          </p>

          <h1
            className="mt-6 font-display text-[clamp(3.25rem,11vw,8.5rem)] font-medium leading-[0.95] tracking-[-0.02em] text-papel"
            data-split
          >
            {site.nombre}
            <br />
            {site.apellido}
            <span className="text-bronce">.</span>
          </h1>

          <p
            className="mt-8 max-w-xl text-lg leading-relaxed text-papel-dim"
            data-reveal
            data-reveal-delay="0.15"
          >
            {hero.bajada}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4" data-reveal data-reveal-delay="0.3">
            <SaludoAudio />
            <a href="#contacto" className="btn-fantasma">
              Consultar una causa
            </a>
          </div>
        </div>

        {/* Retrato duotono */}
        <div className="relative lg:col-span-5" data-reveal data-reveal-delay="0.2">
          <div className="relative overflow-hidden border border-linea">
            <img
              src={hero.retrato}
              alt={hero.retratoAlt}
              className="aspect-[4/5] w-full scale-110 object-cover"
              data-parallax
              loading="eager"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-tinta/60 via-transparent to-transparent" />
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between font-mono text-[0.625rem] uppercase tracking-[0.2em] text-papel-dim">
            <span>{site.titulo}</span>
            <span>{site.matricula}</span>
          </figcaption>
        </div>
      </div>

      {/* Línea de guardia al pie del hero */}
      <div className="hairline-t">
        <div className="container-rb flex flex-wrap items-center justify-between gap-3 py-4">
          <p className="caratula text-papel-dim">{hero.guardia}</p>
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-papel-dim">
            {site.ciudad}
          </p>
        </div>
      </div>
    </section>
  )
}
