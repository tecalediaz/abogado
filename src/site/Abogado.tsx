import { abogado } from './content'

export function Abogado() {
  return (
    <section id="abogado" className="scroll-mt-[7.5rem] bg-white">
      <div className="container-mv grid items-start gap-12 py-20 md:grid-cols-12 md:gap-10 md:py-28">
        <figure className="md:col-span-5" data-reveal>
          <img
            src={abogado.retrato}
            alt={abogado.retratoAlt}
            className="aspect-[4/5] w-full object-cover object-[center_18%]"
            width={720}
            height={900}
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="md:col-span-6 md:col-start-7">
          <p className="copete" data-reveal>
            {abogado.copete}
          </p>
          <h2 className="titulo-seccion mt-4" data-reveal data-reveal-delay="0.06">
            {abogado.titulo}
          </h2>
          <p className="mt-2 text-gris" data-reveal data-reveal-delay="0.08">
            {abogado.cargo}
          </p>

          <div
            className="mt-8 space-y-4 text-[1.0125rem] leading-relaxed text-carbon-suave"
            data-reveal
            data-reveal-delay="0.1"
          >
            {abogado.bio.map((parrafo) => (
              <p key={parrafo.slice(0, 28)}>{parrafo}</p>
            ))}
          </div>

          <ol className="mt-10 border-t border-piedra" data-reveal data-reveal-delay="0.14">
            {abogado.linea.map((item) => (
              <li
                key={item.anio}
                className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-piedra py-3.5"
              >
                <span className="font-serif text-marino">{item.anio}</span>
                <span className="text-[0.9375rem] text-carbon-suave">{item.hecho}</span>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-sm text-gris" data-reveal>
            {abogado.colegio}
          </p>

          <div className="mt-8" data-reveal>
            <a href="#contacto" className="btn-contorno">
              {abogado.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
