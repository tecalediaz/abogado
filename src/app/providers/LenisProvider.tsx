import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { ReactLenis, useLenis } from 'lenis/react'
import { useEffect } from 'react'

import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

function LenisScrollTriggerSync() {
  const lenis = useLenis()
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced || !lenis) return

    const unsubScroll = lenis.on('scroll', ScrollTrigger.update)

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (arguments.length && typeof value === 'number') {
          lenis.scrollTo(value, { immediate: true })
        }
        return lenis.scroll
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        }
      },
    })

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tickerCb)
    gsap.ticker.lagSmoothing(0)

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })

    return () => {
      cancelAnimationFrame(rafId)
      unsubScroll()
      gsap.ticker.remove(tickerCb)
      ScrollTrigger.clearScrollMemory()
    }
  }, [lenis, reduced])

  return null
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const reduced = usePrefersReducedMotion()

  if (reduced) {
    return <>{children}</>
  }

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        duration: 1.15,
        smoothWheel: true,
        touchMultiplier: 1.5,
      }}
    >
      <LenisScrollTriggerSync />
      {children}
    </ReactLenis>
  )
}
