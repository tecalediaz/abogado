import { metodo } from './content'

export function Metodo() {
  return (
    <section id="metodo" className="scroll-mt-16 bg-tinta-2">
      <div className="container-rb py-20 md:py-28">
        <div className="max-w-2xl">
          <p className="caratula" data-reveal>
            Método de trabajo
          </p>
          <h2
            className="mt-5 font-display text-4xl font-medium leading-tight tracking-tight text-papel md:text-5xl"
            data-split
          >
            Tres reglas que no se negocian.
          </h2>
          <p className="mt-6 text-papel-dim" data-reveal>
            {metodo.intro}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-linea bg-linea md:grid-cols-3">
          {metodo.reglas.map((regla, i) => (
            <article
              key={regla.titulo}
              className="bg-tinta-2 p-8 md:p-10"
              data-reveal
              data-reveal-delay={i * 0.12}
            >
              <p className="font-mono text-xs text-bronce">Regla {i + 1} / 3</p>
              <h3 className="mt-5 font-display text-2xl text-papel">{regla.titulo}</h3>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-papel-dim">
                {regla.detalle}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
