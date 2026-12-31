import { Braces, CodeXml, Database, PanelsTopLeft, Server, Sparkles, Wrench } from 'lucide-react'
import styles from './SkillsSection.module.css'

const groups = [
  { title: 'Front-end', icon: PanelsTopLeft, skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Angular', 'Tailwind CSS', 'GSAP'] },
  { title: 'Back-end', icon: Server, skills: ['Node.js', 'Python', 'APIs REST'] },
  { title: 'Bancos de dados', icon: Database, skills: ['MySQL', 'PostgreSQL'] },
  { title: 'Ferramentas e IA', icon: Wrench, skills: ['GitHub', 'Inteligência artificial'] },
]

function Keycaps() {
  return (
    <div className={styles.keys} aria-hidden="true">
      <span><CodeXml /></span>
      <span><Braces /></span>
      <span><Sparkles /></span>
    </div>
  )
}

export default function SkillsSection({ mono }: { mono: string }) {
  return (
    <section className={styles.section + ' ' + mono} id="skills" aria-labelledby="skills-title">
      <svg className={styles.wave} viewBox="0 0 840 32" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 0H840V16Q630 -6 420 16T0 16Z" />
      </svg>
      <div className={styles.inner}>
        <header>
          <p className={styles.label}>04 / SKILLS</p>
          <h2 id="skills-title">Minha caixa de<br />ferramentas<span>.</span></h2>
          <Keycaps />
        </header>
        <div className={styles.groups}>
          {groups.map(({ title, icon: Icon, skills }) => (
            <div className={styles.group} key={title}>
              <div className={styles.icon}><Icon aria-hidden="true" /></div>
              <div>
                <h3>{title}</h3>
                <ul aria-label={title}>
                  {skills.map(skill => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
