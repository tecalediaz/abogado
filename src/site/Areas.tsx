import { useState } from 'react'
import { areas } from './content'

export function Areas() {
  const [activa, setActiva] = useState<number | null>(0)

  return (
    <section id="areas" className="hairline-t scroll-mt-16">
      <div className="container-rb grid grid-cols-1 gap-10 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="caratula" data-reveal>
            Áreas de práctica
          </p>
          <h2
            className="mt-5 font-display text-4xl font-medium leading-tight tracking-tight text-papel md:text-5xl"
            data-split
          >
            Un solo fuero: el penal.
          </h2>
          <p className="mt-6 max-w-sm text-papel-dim" data-reveal>
            El estudio no atiende divorcios ni despidos. Toda la práctica está
            dedicada al derecho penal, y eso se nota en el resultado.
          </p>
        </div>

        <ul className="lg:col-span-8">
          {areas.map((area, i) => {
            const abierta = activa === i
            return (
              <li key={area.numero} className="hairline-t last:border-b last:border-linea" data-reveal>
                <button
                  type="button"
                  onClick={() => setActiva(abierta ? null : i)}
                  aria-expanded={abierta}
                  className="group flex w-full items-baseline gap-5 py-6 text-left md:gap-8"
                >
                  <span className="w-8 shrink-0 font-mono text-xs text-bronce">{area.numero}</span>
                  <span
                    className={`flex-1 font-display text-xl transition-colors duration-300 md:text-2xl ${
                      abierta ? 'text-bronce-vivo' : 'text-papel group-hover:text-bronce-vivo'
                    }`}
                  >
                    {area.nombre}
                  </span>
                  <span
                    className={`font-mono text-lg text-papel-dim transition-transform duration-300 ${abierta ? 'rotate-45' : ''}`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-400 ease-out ${
                    abierta ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 pl-13 pr-4 text-papel-dim md:pl-16">
                      {area.detalle}
                    </p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
