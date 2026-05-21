import { SITE } from '../../constants/site'
import { cn } from '../../lib/utils'

type SiteLogoProps = {
  className?: string
  imageClassName?: string
}

export function SiteLogo({ className, imageClassName }: SiteLogoProps) {
  return (
    <span className={cn('inline-flex shrink-0 items-center', className)}>
      <img
        src={SITE.logoLight}
        alt={SITE.name}
        width={180}
        height={48}
        className={cn('h-10 w-auto max-w-[11rem] object-contain object-left dark:hidden sm:h-11 sm:max-w-[12.5rem]', imageClassName)}
      />
      <img
        src={SITE.logoDark}
        alt={SITE.name}
        width={180}
        height={48}
        className={cn('hidden h-10 w-auto max-w-[11rem] object-contain object-left dark:block sm:h-11 sm:max-w-[12.5rem]', imageClassName)}
      />
    </span>
  )
}
