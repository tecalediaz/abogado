import '../animations/gsap.config'
import { useGSAP } from '@gsap/react'
import type { RefObject } from 'react'

import { setupBatchReveal } from '../animations/scrollReveal'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

export function useBatchReveal(scope: RefObject<HTMLElement | null>) {
  const reduced = usePrefersReducedMotion()

  useGSAP(
    () => {
      if (reduced || !scope.current) return
      return setupBatchReveal(scope.current)
    },
    { scope, dependencies: [reduced] },
  )
}
