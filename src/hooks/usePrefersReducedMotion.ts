import { useContext } from 'react'

import { MotionPreferenceContext } from '../context/motion-preference-context'

export function usePrefersReducedMotion() {
  return useContext(MotionPreferenceContext)
}
