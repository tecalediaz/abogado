import { Building2 } from 'lucide-react'

import { Separator } from '../ui/separator'
import { NAV_ITEMS } from '../../constants/navigation'
import { SITE } from '../../constants/site'
import { useSmoothScrollTo } from '../../hooks/useSmoothScrollTo'

export function SiteFooter() {
  const scrollTo = useSmoothScrollTo()

  return (
    <footer className="border-t border-ivory/12 bg-void pb-10 pt-16">
      <div className="container-vc grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-display text-2xl tracking-[0.2em] text-gold">V&C</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate">
            {SITE.name}. Derecho corporativo, M&A y arbitraje con presencia en
            cuatro centros financieros globales.
          </p>
          <a
            href="#"
            className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate transition hover:text-gold"
            aria-label="LinkedIn (demostración)"
            onClick={(e) => e.preventDefault()}
          >
            <Building2 className="h-4 w-4" />
            LinkedIn
          </a>
        </div>

        <nav
          className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5"
          aria-label="Pie de página"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="text-left text-xs uppercase tracking-[0.14em] text-slate transition hover:text-ivory"
              onClick={() => scrollTo(item.href)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="lg:col-span-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
            Boletín ejecutivo
          </p>
          <p className="mt-2 text-xs text-slate">
            Perspectivas trimestrales sobre M&A y arbitraje (contenido ficticio).
          </p>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault()
            }}
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Correo electrónico
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="correo@empresa.com"
              className="h-10 flex-1 rounded-md border border-input bg-carbon px-3 text-sm text-ivory placeholder:text-slate/60"
            />
            <button
              type="submit"
              className="rounded-md bg-gold px-4 text-xs font-semibold uppercase tracking-[0.12em] text-void transition hover:bg-gold/90"
            >
              Unirse
            </button>
          </form>
        </div>
      </div>

      <Separator className="container-vc my-10 bg-border" />

      <div className="container-vc flex flex-col gap-4 text-center text-[11px] leading-relaxed text-slate sm:flex-row sm:justify-between sm:text-left">
        <p>© {new Date().getFullYear()} {SITE.shortName}. Todos los derechos reservados.</p>
        <p className="max-w-xl">{SITE.disclaimer}</p>
      </div>
    </footer>
  )
}
