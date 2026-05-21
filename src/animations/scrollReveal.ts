import './gsap.config'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

function revealElements(targets: gsap.TweenTarget) {
  gsap.to(targets, {
    opacity: 1,
    y: 0,
    stagger: 0.07,
    duration: 0.75,
    ease: 'power3.out',
    overwrite: true,
    clearProps: 'transform',
  })
}

/**
 * Registra reveals por elemento dentro de un contenedor (usar con useGSAP + scope).
 */
export function setupBatchReveal(
  container: HTMLElement | null,
  selector = '[data-reveal]',
) {
  if (!container) return () => {}

  const ctx = gsap.context(() => {
    const items = gsap.utils.toArray<HTMLElement>(
      container.querySelectorAll(selector),
    )
    if (items.length === 0) return

    items.forEach((el) => {
      gsap.set(el, { opacity: 0, y: 36 })

      ScrollTrigger.create({
        trigger: el,
        start: 'top 92%',
        once: true,
        onEnter: () => revealElements(el),
      })

      if (ScrollTrigger.isInViewport(el, 0.15)) {
        revealElements(el)
      }
    })
  }, container)

  return () => ctx.revert()
}
