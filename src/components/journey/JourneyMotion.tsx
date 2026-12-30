'use client'

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { gsap } from 'gsap'
import styles from './Journey.module.css'

export function Timeline({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const element = list.current!
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let frame = 0
      function draw() {
        frame = 0
        const { top, height } = element.getBoundingClientRect()
        const progress = gsap.utils.clamp(0, 1, (window.innerHeight * .82 - top) / height)
        element.style.setProperty('--progress', String(progress))
      }
      function schedule() {
        if (!frame) frame = requestAnimationFrame(draw)
      }
      const resize = new ResizeObserver(schedule)
      resize.observe(element)
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule)
      draw()

      const tweens: gsap.core.Tween[] = []
      const observer = new IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting).map(entry => entry.target)
        if (!visible.length) return
        visible.forEach(card => observer.unobserve(card))
        tweens.push(gsap.from(visible, {
          opacity: 0, y: 22, duration: .55, stagger: .11, ease: 'power3.out',
          clearProps: 'opacity,transform',
        }))
      })
      Array.from(element.children).forEach(card => observer.observe(card))
      return () => {
        observer.disconnect()
        resize.disconnect()
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
        cancelAnimationFrame(frame)
        element.style.removeProperty('--progress')
        tweens.forEach(tween => tween.revert())
      }
    })
    return () => media.revert()
  }, [])
  return <ol className={styles.timeline} ref={list}>{children}</ol>
}

export function CertificationPanel({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className={styles.card}>
      <h4>
        <button type="button" aria-expanded={open} aria-controls={id}
          onClick={() => setOpen(value => !value)}>
          Cursos complementares e certificações
          <ChevronDown aria-hidden />
        </button>
      </h4>
      <div className={styles.panel} id={id} inert={!open}>
        <div>{children}</div>
      </div>
    </div>
  )
}
