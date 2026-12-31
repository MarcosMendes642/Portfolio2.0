'use client'

import dynamic from 'next/dynamic'
import { Component, useEffect, useRef, useState } from 'react'
import { Download } from 'lucide-react'
import styles from './AboutSection.module.css'

const AboutModel = dynamic(() => import('./AboutModel'), { ssr: false })

class Portrait extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? <span className={styles.initials}>MM</span> : <AboutModel />
  }
}

export default function AboutSection({ resume }: { resume?: string }) {
  const section = useRef<HTMLElement>(null)
  const [load, setLoad] = useState(false)
  useEffect(() => {
    const element = section.current!
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setLoad(true)
      preload.disconnect()
    }, { rootMargin: '320px' })
    const reveal = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      element.classList.add(styles.visible)
      reveal.disconnect()
    }, { rootMargin: '0px 0px -8% 0px' })
    preload.observe(element)
    reveal.observe(element)
    return () => { preload.disconnect(); reveal.disconnect() }
  }, [])

  return (
    <section className={styles.about} ref={section} id="sobre" aria-labelledby="sobre-title">
      <svg className={styles.wave} viewBox="0 0 840 32" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 0H840V16Q630 38 420 16T0 16Z" />
      </svg>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>01 / Sobre mim</p>
        <div className={styles.card}>
          <div className={styles.model}>{load && <Portrait />}</div>
          <span className={styles.tag}>&lt;developer /&gt;</span>
        </div>
        <div className={styles.copy}>
          <h2 id="sobre-title">Muito além<br />do código<span>.</span></h2>
          <p>Sou Marcos Mendes, desenvolvedor apaixonado por tecnologia, dados e resolução de problemas.</p>
          <p>Busco transformar ideias em soluções digitais funcionais, eficientes e com propósito.</p>
          <dl>
            <div><dt>Desenvolvimento</dt><dd>Full Stack</dd></div>
            <div><dt>Tecnologia</dt><dd>Dados &amp; Software</dd></div>
          </dl>
          {resume && <a className="pill" href={resume} download="Curriculo_Marcos_Martins.pdf">
            Baixar currículo <Download aria-hidden="true" />
          </a>}
        </div>
      </div>
    </section>
  )
}
