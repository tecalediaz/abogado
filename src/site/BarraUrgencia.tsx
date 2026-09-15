import { barraUrgencia, site } from './content'

export function BarraUrgencia({ compacto }: { compacto: boolean }) {
  return (
    <div className="bg-urgencia text-white">
      <div
        className={`container-mv flex items-center justify-between gap-3 transicion-compacto ${
          compacto ? 'py-1.5' : 'py-2.5'
        }`}
      >
        <p
          className={`min-w-0 truncate font-medium tracking-[0.02em] transicion-compacto ${
            compacto ? 'text-[0.75rem]' : 'text-[0.8125rem]'
          }`}
        >
          {barraUrgencia.texto}
        </p>
        <div
          className={`flex shrink-0 items-center transicion-compacto ${compacto ? 'gap-1.5' : 'gap-2'}`}
        >
          <a
            href={site.telefonoHref}
            className={`inline-flex items-center bg-white font-semibold tracking-[0.04em] text-urgencia uppercase transicion-compacto hover:opacity-90 ${
              compacto ? 'px-2.5 py-1 text-[0.6875rem]' : 'px-3 py-1.5 text-[0.75rem]'
            }`}
          >
            {barraUrgencia.llamar}
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className={`hidden items-center border border-white/70 font-semibold tracking-[0.04em] uppercase transicion-compacto hover:bg-white hover:text-urgencia sm:inline-flex ${
              compacto ? 'px-2.5 py-1 text-[0.6875rem]' : 'px-3 py-1.5 text-[0.75rem]'
            }`}
          >
            {barraUrgencia.whatsapp}
          </a>
        </div>
      </div>
    </div>
  )
}
