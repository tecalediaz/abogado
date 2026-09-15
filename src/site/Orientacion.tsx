import { orientacion } from './content'

export function Orientacion() {
  return (
    <section id="orientacion" className="scroll-mt-[7.5rem] bg-niebla">
      <div className="container-mv py-20 md:py-28">
        <div className="max-w-2xl" data-reveal>
          <p className="copete">{orientacion.copete}</p>
          <h2 className="titulo-seccion mt-4">{orientacion.titulo}</h2>
          <p className="mt-5 text-carbon-suave">{orientacion.bajada}</p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {orientacion.items.map((nota, i) => (
            <article key={nota.titulo} data-reveal data-reveal-delay={i * 0.1}>
              <img
                src={nota.imagen}
                alt={nota.imagenAlt}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <p className="mt-5 text-[0.75rem] tracking-[0.12em] text-gris uppercase">
                {nota.fecha}
              </p>
              <h3 className="mt-2 font-serif text-[1.65rem] leading-tight text-marino">
                {nota.titulo}
              </h3>
              <p className="mt-3 text-[0.9875rem] leading-relaxed text-carbon-suave">{nota.bajada}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
