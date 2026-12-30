import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import { useRef, type PointerEvent } from 'react'
import type { Project } from '../../data/projects'
import styles from './Projects.module.css'

export function TechnologyBadge({ name }: { name: string }) {
  return <li className={styles.badge}>{name}</li>
}

export default function ProjectCard({ project }: { project: Project }) {
  const surface = useRef<HTMLElement>(null)

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' ||
        !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    surface.current!.style.transform = `rotateX(${-y * 4}deg) rotateY(${x * 5}deg)`
  }

  function reset() { surface.current?.style.removeProperty('transform') }

  return (
    <div className={styles.frame} onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      <article ref={surface} className={styles.card} aria-labelledby={project.slug}>
        <div className={styles.cover}>
          <div className={styles.art}>
            <Image src={project.image} alt="" fill sizes="(max-width: 760px) 86vw, (min-width: 1680px) 710px, 42vw"
              className={styles.glow} />
            <Image src={project.image} alt="" fill sizes="(max-width: 760px) 86vw, (min-width: 1680px) 710px, 42vw"
              className={project.imageType === 'screenshot' ? styles.screenshot : styles.banner} />
          </div>
        </div>
        <div className={styles.body}>
          <p className={styles.number}>
            {String(project.id).padStart(2, '0')} / {project.category}
            {project.year && <span>{project.year}</span>}
          </p>
          <h3 id={project.slug}>{project.title}</h3>
          <p className={styles.description}>{project.description}</p>
          <ul className={styles.stack} aria-label="Tecnologias">
            {project.technologies.map(name => <TechnologyBadge name={name} key={name} />)}
          </ul>
          <footer className={styles.links}>
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                aria-label={'GitHub de ' + project.title + ' (nova aba)'}>
                <Github aria-hidden /> GitHub
              </a>
            )}
            {project.detailsUrl && <Link href={project.detailsUrl}>Detalhes <ArrowRight aria-hidden /></Link>}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.demo}>
                {project.category === 'Back-end' ? 'Abrir API' : 'Ver demo'}
                <span className="sr-only"> de {project.title} (nova aba)</span>
                <ArrowUpRight aria-hidden />
              </a>
            )}
          </footer>
        </div>
      </article>
    </div>
  )
}
