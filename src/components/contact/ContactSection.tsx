import { ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react'
import ContactPortrait from './ContactPortrait'
import styles from './Contact.module.css'

const channels = [
  { name: 'E-mail', text: 'DevMarcosMendes@gmail.com', href: 'mailto:DevMarcosMendes@gmail.com', icon: Mail },
  { name: 'Telefone', text: '(24) 99912-8061', href: 'tel:+5524999128061', icon: Phone },
  { name: 'GitHub', text: 'MarcosMendes642', href: 'https://github.com/MarcosMendes642', icon: Github },
  { name: 'LinkedIn', text: 'Marcos Mendes', href: 'https://www.linkedin.com/in/marcos-mendes-516984448/', icon: Linkedin },
]

export default function ContactSection({ mono }: { mono: string }) {
  return (
    <section id="contato" aria-labelledby="contact-title" className={styles.section + ' ' + mono}>
      <div className={styles.inner}>
        <header>
          <p className={styles.label}>05 / CONTATO</p>
          <h2 id="contact-title">Vamos conversar<span>?</span></h2>
        </header>
        <address className={styles.channels}>
          {channels.map(({ name, text, href, icon: Icon }) => {
            const external = href.startsWith('https:')
            return (
              <a key={name} href={href} target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}>
                <span className={styles.icon}><Icon aria-hidden /></span>
                <span>
                  <span className={styles.name}>{name}</span>
                  {text}
                  {external && <span className="sr-only"> (nova aba)</span>}
                </span>
                <ArrowUpRight aria-hidden />
              </a>
            )
          })}
        </address>
        <ContactPortrait />
      </div>
    </section>
  )
}
