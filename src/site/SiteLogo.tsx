import { site } from './content'

type SiteLogoProps = {
  className?: string
}

export function SiteLogo({ className = 'h-5 w-auto' }: SiteLogoProps) {
  return (
    <img
      src={site.logo}
      alt={`${site.nombreCompleto} — ${site.titulo}`}
      className={className}
      width={140}
      height={28}
      decoding="async"
    />
  )
}
