import { barraUrgencia, site } from './content'

export function BarraUrgencia() {
  return (
    <div className="bg-urgencia text-white">
      <div className="container-mv flex items-center justify-between gap-3 py-2.5">
        <p className="min-w-0 truncate text-[0.8125rem] font-medium tracking-[0.02em]">
          {barraUrgencia.texto}
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={site.telefonoHref}
            className="inline-flex items-center bg-white px-3 py-1.5 text-[0.75rem] font-semibold tracking-[0.04em] text-urgencia uppercase transition-opacity hover:opacity-90"
          >
            {barraUrgencia.llamar}
          </a>
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center border border-white/70 px-3 py-1.5 text-[0.75rem] font-semibold tracking-[0.04em] uppercase transition-colors hover:bg-white hover:text-urgencia sm:inline-flex"
          >
            {barraUrgencia.whatsapp}
          </a>
        </div>
      </div>
    </div>
  )
}
