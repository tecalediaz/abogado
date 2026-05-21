import { useEffect, useState } from 'react'

import type { NavItem } from '../types'

export function useScrollSpy(
  sectionIds: string[],
  options?: IntersectionObserverInit,
) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '')

  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (els.length === 0) return

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))
        const top = visible[0]
        if (top?.target.id) setActiveId(top.target.id)
      },
      {
        root: null,
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
        ...options,
      },
    )

    for (const el of els) obs.observe(el)
    return () => obs.disconnect()
  }, [sectionIds, options])

  return activeId
}

export function navIdsFromItems(items: NavItem[]) {
  return items.map((i) => i.id)
}
