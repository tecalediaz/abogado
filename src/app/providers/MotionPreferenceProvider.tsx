import {
  useLayoutEffect,
  useState,
  type ReactNode,
} from 'react'

import { MotionPreferenceContext } from '../../context/motion-preference-context'

export function MotionPreferenceProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useLayoutEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return (
    <MotionPreferenceContext.Provider value={reduced}>
      {children}
    </MotionPreferenceContext.Provider>
  )
}
