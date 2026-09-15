import { proceso } from './content'

export function Proceso() {
  return (
    <section id="proceso" className="scroll-mt-[7.5rem] bg-white">
      <div className="container-mv py-20 md:py-28">
        <div className="max-w-2xl" data-reveal>
          <p className="copete">{proceso.copete}</p>
          <h2 className="titulo-seccion mt-4">{proceso.titulo}</h2>
          <p className="mt-5 text-carbon-suave">{proceso.bajada}</p>
        </div>

        <ol className="mt-16 grid gap-0 md:grid-cols-4">
          {proceso.etapas.map((etapa, i) => (
            <li
              key={etapa.n}
              className="relative border-t border-piedra py-8 md:border-t-0 md:border-l md:px-6 md:py-0 first:md:border-l-0 first:md:pl-0"
              data-reveal
              data-reveal-delay={i * 0.08}
            >
              <span
                className={`font-serif text-sm tracking-[0.12em] ${
                  i === 0 ? 'text-urgencia' : 'text-gris'
                }`}
              >
                {etapa.n}
              </span>
              <h3 className="mt-3 font-serif text-[1.5rem] leading-tight text-marino">
                {etapa.nombre}
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-carbon-suave">
                {etapa.detalle}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
