import { type LucideIcon } from 'lucide-react'

import { cn } from '../../lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  titleId?: string
  description?: string
  align?: 'left' | 'center'
  className?: string
  icon?: LucideIcon
  /** Si false, no participa en batch reveal (evita solapes con transform de GSAP). */
  reveal?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  titleId,
  description,
  align = 'left',
  className,
  icon: Icon,
  reveal = true,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
      {...(reveal ? { 'data-reveal': true } : {})}
    >
      {(eyebrow || Icon) && (
        <div
          className={cn(
            'flex items-center gap-3',
            align === 'center' && 'justify-center',
          )}
        >
          {Icon ? (
            <Icon className="h-4 w-4 text-gold" aria-hidden />
          ) : (
            <span className="h-px w-10 bg-gold/60" aria-hidden />
          )}
          {eyebrow ? (
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
              {eyebrow}
            </p>
          ) : null}
        </div>
      )}
      <h2
        id={titleId}
        className="mt-5 pb-1 font-display text-4xl leading-[1.12] text-ivory sm:text-5xl sm:leading-[1.1] lg:text-6xl"
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-8 max-w-2xl text-base leading-relaxed text-slate sm:text-lg',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
