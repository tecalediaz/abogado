import { nav, site } from './content'
import { SiteLogo } from './SiteLogo'

export function Footer() {
  const anio = new Date().getFullYear()

  return (
    <footer className="hairline-t">
      <div className="container-rb py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <SiteLogo className="h-6 w-auto" />
            <p className="caratula mt-3 text-papel-dim">
              {site.titulo} — {site.ciudad}
            </p>
          </div>

          <nav aria-label="Pie de página">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-papel-dim transition-colors hover:text-bronce-vivo"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="hairline-t mt-10 pt-6">
          <p className="text-xs leading-relaxed text-papel-dim/80">{site.disclaimer}</p>
          <p className="mt-3 font-mono text-[0.625rem] uppercase tracking-[0.2em] text-papel-dim/60">
            © {anio} {site.nombreCompleto} · {site.matricula}
          </p>
        </div>
      </div>
    </footer>
  )
}
