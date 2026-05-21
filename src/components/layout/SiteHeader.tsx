import { useLenis } from 'lenis/react'
import { useEffect, useState } from 'react'

import { ThemeToggle } from '../shared/ThemeToggle'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'
import { useSmoothScrollTo } from '../../hooks/useSmoothScrollTo'

export function SiteHeader() {
  const scrollTo = useSmoothScrollTo()
  const lenis = useLenis()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateFromY = (y: number) => {
      setScrolled(y > 48)
    }

    if (lenis) {
      const unsub = lenis.on('scroll', () => {
        updateFromY(lenis.scroll)
      })
      updateFromY(lenis.scroll)
      return () => {
        unsub()
      }
    }

    const onScroll = () => updateFromY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [lenis])

  const handleNav = (href: string) => {
    scrollTo(href)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[80] flex justify-center px-4 sm:px-6">
      <div
        className={cn(
          'pointer-events-auto flex w-full max-w-2xl items-center justify-between gap-3 border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          scrolled
            ? 'mt-3 max-w-xl rounded-full border-gold/25 bg-[var(--glass-bg)] px-3.5 py-2 shadow-[var(--glass-shadow)] backdrop-blur-xl sm:max-w-2xl sm:px-4'
            : 'mt-5 max-w-2xl rounded-full border-ivory/10 bg-[var(--glass-bg)] px-5 py-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:px-6 sm:py-4',
        )}
      >
        <a
          href="#inicio"
          className="group shrink-0 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          onClick={(e) => {
            e.preventDefault()
            handleNav('#inicio')
          }}
          aria-label="Ir al inicio"
        >
          <span
            className={cn(
              'font-display font-medium tracking-[0.24em] text-ivory transition-all duration-500 group-hover:text-gold',
              scrolled ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl',
            )}
          >
            V&C
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle compact={scrolled} />
          <Button
            type="button"
            variant={scrolled ? 'default' : 'goldOutline'}
            size="sm"
            className={cn(
              'rounded-full uppercase tracking-[0.1em] transition-all duration-500',
              scrolled
                ? 'h-8 px-3 text-[10px] sm:h-9 sm:px-4 sm:text-xs'
                : 'h-9 px-4 text-[11px] sm:h-10 sm:px-5 sm:text-xs',
            )}
            onClick={() => handleNav('#contacto')}
          >
            <span className="sm:hidden">Consulta</span>
            <span className="hidden sm:inline">Consulta confidencial</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
