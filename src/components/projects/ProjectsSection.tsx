'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { filterProjects, filters, type ProjectFilter, type Project } from '../../data/projects'
import ProjectCard from './ProjectCard'
import styles from './Projects.module.css'

export function ProjectsHeader() {
  return (
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>03 / PROJETOS</p>
        <h2 id="projects-title">Ideias que viraram<br />realidade<span>.</span></h2>
      </div>
      <p className={styles.summary}>
        Uma seleção de projetos que representam minhas habilidades, criatividade e evolução como desenvolvedor.
      </p>
    </header>
  )
}

interface FilterProps {
  active: ProjectFilter
  onChange: (category: ProjectFilter) => void
}

export function ProjectFilters({ active, onChange }: FilterProps) {
  return (
    <div className={styles.filters} role="group" aria-label="Filtrar projetos por categoria">
      {filters.map(category => (
        <button type="button" key={category} aria-pressed={active === category}
          aria-controls="project-grid" onClick={() => onChange(category)}>
          {category}
        </button>
      ))}
    </div>
  )
}

export function ProjectGrid({ items }: { items: readonly Project[] }) {
  return (
    <ul id="project-grid" className={styles.grid}>
      {items.map(project => (
        <li key={project.slug}><ProjectCard project={project} /></li>
      ))}
    </ul>
  )
}

export default function ProjectsSection({ mono }: { mono: string }) {
  const [active, setActive] = useState<ProjectFilter>('Todos')
  const section = useRef<HTMLElement>(null)
  const items = filterProjects(active)

  useEffect(() => {
    const root = section.current!
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const grid = root.querySelector('ul')!
      const reveals = [
        root.querySelector('header')!,
        root.querySelector('[role="group"]')!,
        grid,
      ]
      const animations: gsap.core.Tween[] = []
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          observer.unobserve(entry.target)
          animations.push(gsap.from(entry.target === grid ? Array.from(grid.children) : entry.target, {
            opacity: 0, y: 24, stagger: .1, duration: .55, ease: 'power3.out',
            clearProps: 'transform,opacity', overwrite: 'auto',
          }))
        }
      }, { rootMargin: '0px 0px -4%' })
      reveals.forEach(element => observer.observe(element))
      return () => {
        observer.disconnect()
        animations.forEach(animation => animation.revert())
      }
    })
    return () => media.revert()
  }, [])

  const previous = useRef(active)
  useLayoutEffect(() => {
    if (previous.current === active) return
    previous.current = active
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cards = section.current!.querySelectorAll('#project-grid > li')
    const animation = gsap.fromTo(cards, { opacity: 0, y: 12 }, {
      opacity: 1, y: 0, duration: .35, stagger: .06, ease: 'power2.out',
      overwrite: 'auto', clearProps: 'opacity,transform',
    })
    return () => { animation.kill() }
  }, [active])

  return (
    <section className={styles.section + ' ' + mono} ref={section} id="projetos" aria-labelledby="projects-title">
      <div className={styles.inner}>
        <ProjectsHeader />
        <ProjectFilters active={active} onChange={setActive} />
        <p className="sr-only" role="status">
          {active}. {items.length === 1 ? '1 projeto encontrado' : items.length + ' projetos encontrados'}.
        </p>
        <ProjectGrid items={items} />
      </div>
    </section>
  )
}
