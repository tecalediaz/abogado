import gsap from 'gsap'

export function runHeroIntro(
  root: HTMLElement | null,
  reduced: boolean,
): (() => void) | void {
  if (!root || reduced) return

  const q = gsap.utils.selector(root)
  const lines = q('[data-hero-line]')
  const sub = q('[data-hero-sub]')
  const ctas = q('[data-hero-cta]')
  const orbs = q('[data-hero-orb]')

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from(lines, {
      yPercent: 100,
      opacity: 0,
      duration: 1.05,
      stagger: 0.12,
      skewY: 2,
    })
      .from(sub, { opacity: 0, y: 24, duration: 0.7 }, '-=0.45')
      .from(ctas, { opacity: 0, y: 20, stagger: 0.1, duration: 0.55 }, '-=0.35')

    gsap.to(orbs, {
      y: '+=28',
      x: '+=12',
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  }, root)

  return () => ctx.revert()
}
