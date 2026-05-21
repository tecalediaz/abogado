import { motion, useSpring } from 'framer-motion'
import { useEffect } from 'react'

import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useMediaQuery } from '../../hooks/useMediaQuery'

export function CustomCursor() {
  const reduced = usePrefersReducedMotion()
  const fine = useMediaQuery('(pointer: fine)')
  const springConfig = { stiffness: 380, damping: 28, mass: 0.25 }
  const x = useSpring(0, springConfig)
  const y = useSpring(0, springConfig)
  const scale = useSpring(1, { stiffness: 400, damping: 22 })

  useEffect(() => {
    if (reduced || !fine) return

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }

    const down = () => scale.set(0.88)
    const up = () => scale.set(1)

    const overMagnetic = (e: Event) => {
      const t = e.target as HTMLElement | null
      if (t?.closest('[data-cursor="magnetic"]')) scale.set(1.35)
    }
    const outMagnetic = (e: Event) => {
      const t = e.target as HTMLElement | null
      if (!t?.closest('[data-cursor="magnetic"]')) scale.set(1)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.body.addEventListener('mouseover', overMagnetic)
    document.body.addEventListener('mouseout', outMagnetic)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.body.removeEventListener('mouseover', overMagnetic)
      document.body.removeEventListener('mouseout', outMagnetic)
    }
  }, [fine, reduced, scale, x, y])

  if (reduced || !fine) return null

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[90]"
      aria-hidden
      style={{ x, y }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2"
        style={{ scale }}
      >
        <div className="h-9 w-9 rounded-full border border-ivory/25 bg-pearl/40" />
        <div className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
      </motion.div>
    </motion.div>
  )
}
