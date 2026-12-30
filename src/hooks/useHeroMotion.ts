import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'

export default function useHeroMotion(root: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { duration: 0.65, ease: 'power3.out' } })
        .from('nav', { opacity: 0, y: -12 })
        .from('[data-reveal]', { opacity: 0, y: 14, stagger: 0.08 }, 0.08)

      gsap.to('.marks', { rotation: 6, repeat: -1, yoyo: true, duration: 1.6, ease: 'sine.inOut' })

    }, root)
    return () => media.revert()
  }, [root])
}
