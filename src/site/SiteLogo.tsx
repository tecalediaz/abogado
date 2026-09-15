import { site } from './content'

type SiteLogoProps = {
  className?: string
  /** 'oscuro' fuerza el wordmark a negro (para fondos claros); 'claro' lo deja blanco */
  variante?: 'claro' | 'oscuro'
}

export function SiteLogo({ className = 'h-6 w-auto', variante = 'oscuro' }: SiteLogoProps) {
  return (
    <img
      src={site.logo}
      alt={`${site.nombreCompleto} — ${site.titulo}`}
      className={`${className} ${variante === 'oscuro' ? 'brightness-0' : 'brightness-0 invert'}`}
      width={140}
      height={28}
      decoding="async"
    />
  )
}
