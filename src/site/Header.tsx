import { useEffect, useState } from 'react'
import { nav, site } from './content'
import { SiteLogo } from './SiteLogo'

function IconoMenu({ abierto }: { abierto: boolean }) {
  return (
    <span className="relative flex h-3.5 w-5 flex-col justify-between" aria-hidden>
      <span
        className={`h-px w-full bg-current transition-transform duration-300 ${
          abierto ? 'translate-y-[6.5px] rotate-45' : ''
        }`}
      />
      <span
        className={`h-px w-full bg-current transition-opacity duration-200 ${
          abierto ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <span
        className={`h-px w-full bg-current transition-transform duration-300 ${
          abierto ? '-translate-y-[6.5px] -rotate-45' : ''
        }`}
      />
    </span>
  )
}

export function Header() {
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    document.documentElement.style.overflow = abierto ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [abierto])

  return (
    <>
      <header className="border-b border-piedra bg-white/95 backdrop-blur-md">
        <div className="container-mv flex h-16 items-center justify-between md:h-[4.5rem]">
          <a href="#inicio" onClick={() => setAbierto(false)} className="flex items-center">
            <SiteLogo className="h-6 w-auto md:h-7" variante="oscuro" />
          </a>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-[0.9375rem] text-carbon-suave transition-colors hover:text-marino"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={site.telefonoHref} className="btn-urgencia hidden sm:inline-flex">
              Llamar
            </a>
            <button
              type="button"
              onClick={() => setAbierto((v) => !v)}
              aria-expanded={abierto}
              aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
              className="flex h-10 w-10 items-center justify-center text-marino lg:hidden"
            >
              <IconoMenu abierto={abierto} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-x-0 bottom-0 top-[6.5rem] z-40 bg-white transition-[opacity,visibility] duration-300 md:top-[7rem] lg:hidden ${
          abierto ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'
        }`}
      >
        <nav className="container-mv flex h-full flex-col justify-center" aria-label="Móvil">
          <ul>
            {nav.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setAbierto(false)}
                  className="flex items-baseline gap-5 border-b border-piedra py-5"
                  style={{
                    transitionDelay: abierto ? `${i * 50}ms` : '0ms',
                    opacity: abierto ? 1 : 0,
                    transform: abierto ? 'translateY(0)' : 'translateY(10px)',
                    transition: 'opacity 0.4s ease, transform 0.4s ease',
                  }}
                >
                  <span className="font-serif text-3xl text-marino">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 text-[0.9375rem] text-gris">
            <a href={site.telefonoHref} className="text-marino">
              {site.telefono}
            </a>
            <a href={site.whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp {site.whatsapp}
            </a>
            <span>{site.direccionCorta}</span>
          </div>
        </nav>
      </div>
    </>
  )
}
