import { NAV_ITEMS } from '../../constants/navigation'
import { SITE } from '../../constants/site'

export function SiteFooter() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-vc-border bg-vc-primary py-12 text-vc-on-primary">
      <div className="container-bb grid gap-10 md:grid-cols-3">
        <div>
          <img
            src={SITE.logoDark}
            alt={SITE.name}
            className="h-9 w-auto max-w-[10rem] object-contain object-left"
          />
          <p className="mt-4 text-sm text-white/70">
            {SITE.tagline} {SITE.city}, {SITE.region}.
          </p>
        </div>

        <nav aria-label="Pie de página">
          <p className="text-xs font-bold uppercase tracking-wider text-white/60">
            Enlaces
          </p>
          <ul className="mt-4 space-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="text-sm text-vc-on-primary/90 transition hover:text-vc-accent"
                  onClick={() => scrollTo(item.href)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-white/60">
            Contacto
          </p>
          <a
            href={`tel:${SITE.phone.replace(/\s/g, '')}`}
            className="mt-4 block font-serif text-xl font-bold text-vc-on-primary no-underline transition hover:text-vc-accent"
          >
            {SITE.phone}
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-2 block text-sm text-vc-on-primary/80 no-underline transition hover:text-vc-accent"
          >
            {SITE.email}
          </a>
        </div>
      </div>

      <div className="container-bb mt-10 border-t border-white/20 pt-8 text-center text-xs text-white/60">
        <p>© {new Date().getFullYear()} {SITE.shortName}. Todos los derechos reservados.</p>
        <p className="mx-auto mt-3 max-w-2xl">{SITE.disclaimer}</p>
      </div>
    </footer>
  )
}
