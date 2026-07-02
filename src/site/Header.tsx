import { useEffect, useState } from 'react'
import { nav, site } from './content'
import { SiteLogo } from './SiteLogo'
import { CopiarTelefono } from './CopiarTelefono'

export function Header() {
  const [abierto, setAbierto] = useState(false)
  const [conFondo, setConFondo] = useState(false)

  useEffect(() => {
    const onScroll = () => setConFondo(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.documentElement.style.overflow = abierto ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [abierto])

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        conFondo || abierto
          ? 'border-b border-linea bg-tinta/95 backdrop-blur-sm'
          : 'border-b border-transparent'
      }`}
    >
      <div className="container-rb flex h-[72px] items-center justify-between">
        <a href="#inicio" className="flex flex-col gap-2 leading-none" onClick={() => setAbierto(false)}>
          <SiteLogo />
          <span className="caratula text-[0.5625rem] tracking-[0.28em]">Abogado penalista</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Principal">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-papel-dim transition-colors hover:text-bronce-vivo"
            >
              {item.label}
            </a>
          ))}
          <CopiarTelefono />
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-expanded={abierto}
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto((v) => !v)}
        >
          <span
            className={`h-px w-6 bg-papel transition-transform duration-300 ${abierto ? 'translate-y-[3.5px] rotate-45' : ''}`}
          />
          <span
            className={`h-px w-6 bg-papel transition-transform duration-300 ${abierto ? '-translate-y-[3.5px] -rotate-45' : ''}`}
          />
        </button>
      </div>
    </header>

      {/* Menú móvil a pantalla completa (fuera del header: su backdrop-blur crearía un containing block) */}
      <div
        className={`fixed inset-x-0 bottom-0 top-[72px] z-40 bg-tinta transition-opacity duration-300 md:hidden ${
          abierto ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <nav
          className="container-rb flex h-full flex-col justify-between pb-10 pt-12"
          aria-label="Móvil"
        >
          <ul className="space-y-2">
            {nav.map((item, i) => (
              <li key={item.id} className="hairline-t">
                <a
                  href={`#${item.id}`}
                  onClick={() => setAbierto(false)}
                  className="flex items-baseline gap-4 py-5"
                >
                  <span className="font-mono text-xs text-bronce">0{i + 1}</span>
                  <span className="font-display text-3xl text-papel">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="space-y-3">
            <p className="caratula">Urgencias las 24 hs</p>
            <a href={site.telefonoHref} className="block font-display text-2xl text-papel">
              {site.telefono}
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
