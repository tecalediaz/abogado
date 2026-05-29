import { useLenis } from 'lenis/react'
import { useCallback } from 'react'

const HEADER_OFFSET = 96

export function useSmoothScrollTo() {
  const lenis = useLenis()

  return useCallback(
    (hash: string) => {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (!el) return

      if (lenis) {
        lenis.scrollTo(el, {
          offset: -HEADER_OFFSET,
          immediate: true,
        })
      } else {
        const top =
          el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
        window.scrollTo({ top, behavior: 'auto' })
      }
    },
    [lenis],
  )
}
