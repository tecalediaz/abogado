import { Menu, X } from 'lucide-react'
import { useState } from 'react'

import { useSmoothScrollTo } from '../../hooks/useSmoothScrollTo'
import { SiteLogo } from '../shared/SiteLogo'
import { ThemeToggle } from '../shared/ThemeToggle'
import { NAV_ITEMS } from '../../constants/navigation'
import { SITE } from '../../constants/site'
import { cn } from '../../lib/utils'

const MAIN_NAV = NAV_ITEMS.filter((item) => item.id !== 'contacto')
const CONTACT = NAV_ITEMS.find((item) => item.id === 'contacto')

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const scrollToSection = useSmoothScrollTo()
  const phoneHref = `tel:${SITE.phone.replace(/\s/g, '')}`

  const scrollTo = (href: string) => {
    setOpen(false)
    scrollToSection(href)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-vc-border bg-vc-card shadow-sm transition-colors">
      <div className="container-bb flex items-center justify-between gap-3 py-3">
        <a
          href="#inicio"
          className="shrink-0 no-underline"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('#inicio')
          }}
          aria-label={`${SITE.name} — inicio`}
        >
          <SiteLogo />
        </a>

        <div className="hidden items-center gap-4 lg:flex">
          <nav className="flex items-center gap-5" aria-label="Principal">
            {MAIN_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                className="text-sm font-semibold text-vc-text no-underline transition hover:text-vc-accent-muted"
                onClick={() => scrollTo(item.href)}
              >
                {item.label}
              </button>
            ))}
            {CONTACT ? (
              <button
                type="button"
                className="text-sm font-semibold text-vc-text transition hover:text-vc-accent-muted"
                onClick={() => scrollTo(CONTACT.href)}
              >
                {CONTACT.label}
              </button>
            ) : null}
            <ThemeToggle />
          </nav>

          <div className="flex flex-col items-end border-l border-vc-border pl-4">
            <a
              href={phoneHref}
              className="font-serif text-xl font-bold text-vc-heading no-underline transition hover:text-vc-accent-muted"
            >
              {SITE.phoneDisplay}
            </a>
            <a
              href="#contacto"
              className="text-xs font-bold uppercase text-vc-link no-underline hover:text-vc-accent"
            >
              {SITE.ctaPhone}
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="rounded p-2 text-vc-heading"
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          'border-t border-vc-border bg-vc-card lg:hidden',
          open ? 'block' : 'hidden',
        )}
      >
        <nav className="container-bb flex flex-col gap-2 py-4" aria-label="Móvil">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="py-2 text-left text-sm font-semibold text-vc-text"
              onClick={() => scrollTo(item.href)}
            >
              {item.label}
            </button>
          ))}
          <a
            href={phoneHref}
            className="py-2 font-serif text-xl font-bold text-vc-heading no-underline"
          >
            {SITE.phone}
          </a>
          <a href="#contacto" className="btn-primary mt-2 text-center no-underline">
            {SITE.ctaPrimary}
          </a>
        </nav>
      </div>
    </header>
  )
}
