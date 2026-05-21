import { useLenis } from 'lenis/react'
import { useEffect, useState } from 'react'

export function ScrollProgress() {
  const lenis = useLenis()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (lenis) {
      const update = () => setProgress(lenis.progress)
      const unsub = lenis.on('scroll', update)
      update()
      return () => {
        unsub()
      }
    }

    const onScroll = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [lenis])

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[95] h-[3px] w-full bg-carbon-raised/50"
      aria-hidden
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-gold-dim via-gold to-gold-dim"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
