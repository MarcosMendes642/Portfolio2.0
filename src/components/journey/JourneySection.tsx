import type { ReactNode } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Award, Building2, Landmark } from 'lucide-react'
import { experience } from '../../data/experience'
import { education } from '../../data/education'
import { certifications, type Certification } from '../../data/certifications'
import { Timeline, CertificationPanel } from './JourneyMotion'
import styles from './Journey.module.css'

export function JourneyHeader() {
  return (
    <header className={styles.header}>
      <div>
        <p className={styles.label}>02 / TRAJETÓRIA</p>
        <h2 id="journey-title">Minha trajetória<span>.</span></h2>
      </div>
      <p className={styles.summary}>Cada experiência, um novo aprendizado. Cada desafio, uma oportunidade de evoluir.</p>
    </header>
  )
}

interface CardProps {
  type: 'work' | 'study'
  title: string
  organization?: string
  logo?: string
  period?: string
  children: ReactNode
}

export function TimelineCard({ type, title, logo, organization, period, children }: CardProps) {
  const Icon = type === 'work' ? Building2 : Landmark
  return (
    <li className={styles.entry}>
      <article className={styles.card}>
        <header className={styles.cardHeader}>
          <div className={styles.logo}>
            {logo ? <Image src={logo} width={56} height={56} alt="" /> : <Icon aria-hidden />}
          </div>
          <div>
            <p className={styles.period}>{period ?? 'A preencher'}</p>
            <h4>{title}</h4>
            {organization && <p className={styles.organization}>{organization}</p>}
          </div>
        </header>
        {children}
      </article>
    </li>
  )
}

function Highlights({ title, items }: { title: string; items?: readonly string[] }) {
  if (!items?.length) return null
  return (
    <div className={styles.highlights}>
      <h5>{title}</h5>
      <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
    </div>
  )
}

export function ExperienceTimeline() {
  return (
    <div>
      <h3><span className={styles.case} aria-hidden />Experiência profissional</h3>
      <Timeline>
        {experience.length === 0 && (
          <TimelineCard type="work" title="Empresa e cargo">
            <p>Período de atuação, responsabilidades, tecnologias, resultados e aprendizados ainda não informados.</p>
          </TimelineCard>
        )}
        {experience.map(job => (
          <TimelineCard key={job.id} type="work" title={job.role} organization={job.company}
            period={job.period} logo={job.logo}>
            <Highlights title="Responsabilidades" items={job.responsibilities} />
            {job.technologies.length > 0 && (
              <ul className={styles.tags} aria-label="Tecnologias">
                {job.technologies.map(tech => <li key={tech}>{tech}</li>)}
              </ul>
            )}
            <Highlights title="Resultados" items={job.results} />
            <Highlights title="Aprendizados" items={job.learnings} />
          </TimelineCard>
        ))}
      </Timeline>
    </div>
  )
}

export function CertificationCard({ item }: { item: Certification }) {
  return (
    <li className={styles.certificate}>
      <Award aria-hidden />
      <div>
        <h5>{item.title}</h5>
        <p>{item.issuer}{item.date && ' · ' + item.date}</p>
        {item.credentialUrl && <a href={item.credentialUrl}>Ver credencial <ArrowUpRight aria-hidden /></a>}
      </div>
    </li>
  )
}

export function EducationTimeline() {
  return (
    <div>
      <h3><span className={styles.cap} aria-hidden />Formação acadêmica</h3>
      <Timeline>
        {education.length === 0 && (
          <TimelineCard type="study" title="Instituição e curso">
            <p>Período, situação da formação e principais conhecimentos adquiridos ainda não informados.</p>
          </TimelineCard>
        )}
        {education.map(study => (
          <TimelineCard key={study.id} type="study" title={study.course} organization={study.institution}
            period={study.period} logo={study.logo}>
            <p className={styles.status}>{study.status}</p>
            <Highlights title="Principais conhecimentos" items={study.knowledge} />
          </TimelineCard>
        ))}
        <li className={styles.entry}>
          <CertificationPanel>
            {certifications.length ? (
              <ul>{certifications.map(item => <CertificationCard item={item} key={item.id} />)}</ul>
            ) : <p>A preencher. Nenhum curso complementar ou certificado cadastrado.</p>}
          </CertificationPanel>
        </li>
      </Timeline>
    </div>
  )
}

export default function JourneySection({ mono }: { mono: string }) {
  return (
    <section id="trajetoria" aria-labelledby="journey-title" className={styles.section + ' ' + mono}>
      <div className={styles.inner}>
        <JourneyHeader />
        <div className={styles.columns}>
          <ExperienceTimeline />
          <EducationTimeline />
        </div>
      </div>
    </section>
  )
}
