import { areas } from './content'

export function Areas() {
  return (
    <section id="areas" className="scroll-mt-[7.5rem] bg-niebla">
      <div className="container-mv py-20 md:py-28">
        <div className="max-w-2xl" data-reveal>
          <p className="copete">{areas.copete}</p>
          <h2 className="titulo-seccion mt-4">{areas.titulo}</h2>
          <p className="mt-5 text-carbon-suave">{areas.bajada}</p>
        </div>

        <ul className="mt-14 border-t border-piedra">
          {areas.items.map((area, i) => (
            <li
              key={area.nombre}
              className="grid gap-3 border-b border-piedra py-8 md:grid-cols-12 md:gap-8 md:py-10"
              data-reveal
              data-reveal-delay={(i % 3) * 0.05}
            >
              <h3 className="font-serif text-[1.375rem] leading-snug text-marino md:col-span-4">
                {area.nombre}
              </h3>
              <p className="text-[0.9875rem] leading-relaxed text-carbon-suave md:col-span-7 md:col-start-6">
                {area.detalle}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
