'use client'

import dynamic from 'next/dynamic'
import { Component, useEffect, useRef, useState, type ReactNode } from 'react'
import { Mail } from 'lucide-react'
import { useAvatarMotion } from '../../hooks/useAvatarMotion'
import styles from './Contact.module.css'

const ContactModel = dynamic(() => import('./ContactModel'), { ssr: false })

class PortraitBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed ? <Mail className={styles.envelope} aria-hidden /> : this.props.children
  }
}

export default function ContactPortrait() {
  const host = useRef<HTMLDivElement>(null)
  const reduced = useAvatarMotion()
  const [loaded, setLoaded] = useState(false)
  const [visible, setVisible] = useState(false)
  const [greeting, setGreeting] = useState(0)
  useEffect(() => {
    const preload = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setLoaded(true)
      preload.disconnect()
    }, { rootMargin: '350px' })
    const observer = new IntersectionObserver(entries => {
      setVisible(entries[entries.length - 1].intersectionRatio >= .25)
    }, { threshold: .25 })
    preload.observe(host.current!)
    observer.observe(host.current!)
    return () => { preload.disconnect(); observer.disconnect() }
  }, [])

  return (
    <div className={styles.portrait} ref={host}>
      {loaded && (
        <PortraitBoundary>
          <div className={styles.model} aria-hidden="true">
            <ContactModel active={visible} reduced={reduced} greeting={greeting} />
          </div>
          <button className={styles.wave} type="button" aria-label="Fazer Marcos acenar"
            onClick={() => setGreeting(count => count + 1)} />
        </PortraitBoundary>
      )}
    </div>
  )
}
