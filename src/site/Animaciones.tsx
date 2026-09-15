import { useEffect } from 'react'

/**
 * Reveals con IntersectionObserver.
 * [data-reveal] aparece al entrar en viewport.
 * Respeta prefers-reduced-motion. Reobserva nodos nuevos (HMR).
 */
export function Animaciones() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      document.documentElement.classList.add('reduce-motion')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            const delay = Number(el.dataset.revealDelay ?? 0)
            el.style.transitionDelay = `${delay}s`
            el.classList.add('visible')
            observer.unobserve(el)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )

    const observeAll = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.visible)').forEach((el) => {
        observer.observe(el)
      })
    }

    observeAll()
    const mo = new MutationObserver(observeAll)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      mo.disconnect()
      observer.disconnect()
    }
  }, [])

  return null
}
