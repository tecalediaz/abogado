import '../../animations/gsap.config'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'

import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import type { Stat } from '../../types'

type StatCounterProps = {
  stat: Stat
}

export function StatCounter({ stat }: StatCounterProps) {
  const root = useRef<HTMLDivElement>(null)
  const valueEl = useRef<HTMLSpanElement>(null)
  const reduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (reduced || !valueEl.current || !root.current) return

      const el = valueEl.current
      const target = stat.value
      const proxy = { v: 0 }

      const tween = gsap.to(proxy, {
        v: target,
        duration: 2.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: root.current,
          start: 'top 92%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = Math.round(proxy.v).toLocaleString('es-ES')
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    },
    { scope: root, dependencies: [stat.value, reduced] },
  )

  const displayValue = stat.value.toLocaleString('es-ES')

  return (
    <div
      ref={root}
      className="flex h-full flex-col rounded-2xl border border-faint bg-pearl/90 p-6 sm:p-8"
    >
      <div className="font-display text-gold">
        {stat.prefix ? (
          <span className="text-2xl sm:text-3xl">{stat.prefix}</span>
        ) : null}
        <span
          ref={valueEl}
          className="block text-4xl leading-none tabular-nums sm:text-5xl lg:text-[3.25rem]"
        >
          {reduced ? displayValue : '0'}
        </span>
        {stat.suffix ? (
          <span className="mt-1 block text-xl leading-tight text-gold/90 sm:text-2xl">
            {stat.suffix}
          </span>
        ) : null}
      </div>
      <p className="mt-auto pt-5 text-sm leading-relaxed text-slate">{stat.label}</p>
    </div>
  )
}
