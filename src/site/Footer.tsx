import { nav, site } from './content'
import { SiteLogo } from './SiteLogo'

const CREDITO = {
  url: 'https://tecalediaz.com',
  logo: '/logo-tecalediaz.png',
  etiqueta: 'Página diseñada y desarrollada por',
} as const

export function Footer() {
  const anio = new Date().getFullYear()

  return (
    <footer className="bg-marino text-white">
      <div className="container-mv py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-4">
            <a href="#inicio" className="inline-block">
              <SiteLogo className="h-7 w-auto" variante="claro" />
            </a>
            <p className="mt-4 text-[0.9375rem] text-white/65">
              {site.titulo} — {site.ciudad}
            </p>
            <p className="mt-2 text-[0.8125rem] text-white/45">{site.matricula}</p>
          </div>

          <nav className="md:col-span-3" aria-label="Pie de página">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white/45">
              Secciones
            </p>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[0.9375rem] text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-5">
            <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white/45">
              Contacto
            </p>
            <ul className="mt-5 space-y-4 text-[0.9375rem]">
              <li>
                <a
                  href={site.telefonoHref}
                  className="font-serif text-xl text-white transition-colors hover:text-white/70"
                >
                  {site.telefono}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  WhatsApp {site.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-white/75 transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </li>
              <li className="text-white/65">{site.direccion}</li>
              <li className="text-white/65">
                {site.horario} · {site.urgencias}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <p className="max-w-3xl text-[0.8125rem] leading-relaxed text-white/40">{site.disclaimer}</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-mv flex flex-col gap-5 py-5 md:flex-row md:items-center md:justify-between">
          <p className="text-[0.8125rem] text-white/40">
            © {anio} {site.nombreCompleto}
          </p>

          <a
            href={CREDITO.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 self-start md:self-auto"
            aria-label="tecAlediaz — diseño y desarrollo web"
          >
            <span className="text-[0.75rem] text-white/35 transition-colors group-hover:text-white/60">
              {CREDITO.etiqueta}
            </span>
            <img
              src={CREDITO.logo}
              alt="tecAlediaz"
              className="h-4 w-auto opacity-50 transition-opacity group-hover:opacity-100"
              width={120}
              height={16}
              loading="lazy"
              decoding="async"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
