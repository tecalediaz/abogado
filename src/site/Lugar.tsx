import { lugar, site } from './content'

export function Lugar() {
  return (
    <section className="relative isolate min-h-[22rem] overflow-hidden md:min-h-[28rem]" data-reveal>
      <img
        src={lugar.imagen}
        alt={lugar.imagenAlt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-marino/78" />
      <div className="container-mv relative flex min-h-[22rem] flex-col justify-end py-14 md:min-h-[28rem] md:py-20">
        <p className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-white/70">
          {lugar.copete}
        </p>
        <h2 className="mt-3 max-w-xl font-serif text-[clamp(2rem,4vw,3rem)] font-medium leading-tight text-white">
          {lugar.titulo}
        </h2>
        <p className="mt-4 max-w-lg text-[1.0625rem] leading-relaxed text-white/80">{lugar.texto}</p>
        <p className="mt-6 text-sm tracking-[0.04em] text-white/65">{site.direccion}</p>
      </div>
    </section>
  )
}
