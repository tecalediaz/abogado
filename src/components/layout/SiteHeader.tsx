import { useLenis } from 'lenis/react'
import { Menu } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '../ui/button'
import { SITE } from '../../constants/site'
import { cn } from '../../lib/utils'
import { useSmoothScrollTo } from '../../hooks/useSmoothScrollTo'

import { MobileNav } from './MobileNav'

export function SiteHeader() {
  const scrollTo = useSmoothScrollTo()
  const lenis = useLenis()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    let lastY = 0

    const updateFromY = (y: number) => {
      setScrolled(y > 32)
      if (y > lastY && y > 160) setHidden(true)
      if (y < lastY || y < 80) setHidden(false)
      lastY = y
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
    setMobileOpen(false)
  }

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[80] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          hidden && '-translate-y-full',
        )}
      >
        <div
          className={cn(
            'border-b transition-all duration-500',
            scrolled
              ? 'glass-panel border-gold/15'
              : 'border-transparent bg-gradient-to-b from-void/90 to-transparent',
          )}
        >
          <div className="container-vc flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5.25rem]">
            <a
              href="#inicio"
              className="group flex items-center gap-3"
              onClick={(e) => {
                e.preventDefault()
                handleNav('#inicio')
              }}
            >
              <span className="font-display text-xl tracking-[0.2em] text-ivory transition-colors group-hover:text-gold sm:text-2xl">
                V&C
              </span>
              <span className="hidden h-8 w-px bg-gold/25 sm:block" />
              <span className="hidden max-w-[11rem] text-[10px] font-medium uppercase leading-snug tracking-[0.18em] text-slate sm:block">
                {SITE.shortName}
              </span>
            </a>

            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="goldOutline"
                size="sm"
                className="hidden uppercase tracking-[0.12em] sm:inline-flex"
                data-cursor="magnetic"
                onClick={() => handleNav('#contacto')}
              >
                Consulta confidencial
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="xl:hidden"
                aria-label="Abrir menú"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <MobileNav
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        onNavigate={handleNav}
      />
    </>
  )
}
