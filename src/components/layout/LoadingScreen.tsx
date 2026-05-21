import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'

import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type LoadingScreenProps = {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const root = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const logo = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const [visible, setVisible] = useState(true)
  const onCompleteRef = useRef(onComplete)
  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useGSAP(
    () => {
      if (reduced) {
        onCompleteRef.current()
        setVisible(false)
        return
      }

      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false)
          onCompleteRef.current()
        },
      })

      tl.fromTo(
        bar.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.6,
          ease: 'power2.inOut',
          transformOrigin: 'left center',
        },
      )
        .to(
          logo.current,
          {
            scale: 1.05,
            duration: 0.35,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut',
          },
          '-=0.35',
        )
        .to(bar.current, { opacity: 0, duration: 0.25 })
        .to(
          root.current,
          { opacity: 0, y: -24, filter: 'blur(8px)', duration: 0.75, ease: 'power3.inOut' },
          '-=0.05',
        )

      return () => {
        tl.kill()
      }
    },
    { scope: root, dependencies: [reduced] },
  )

  if (!visible) return null

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void"
      aria-hidden="true"
    >
      <div
        ref={logo}
        className="font-display text-4xl tracking-[0.35em] text-gold sm:text-5xl"
      >
        V&C
      </div>
      <p className="mt-4 text-xs uppercase tracking-[0.45em] text-slate">
        Velmont & Crown
      </p>
      <div className="mt-10 h-px w-48 overflow-hidden bg-carbon-raised">
        <div
          ref={bar}
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-gold-dim via-gold to-gold-dim"
        />
      </div>
    </div>
  )
}
