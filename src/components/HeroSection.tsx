'use client'

import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import HeroCharacter from './HeroCharacter'
import useHeroMotion from '../hooks/useHeroMotion'

function Button({ href, label, outline = false }: {
  href: string
  label: string
  outline?: boolean
}) {
  return (
    <a href={href} className={outline ? 'pill outline-pill' : 'pill'}>
      {label}{!outline && <ArrowRight aria-hidden="true" />}
    </a>
  )
}

function Navbar() {
  return (
    <nav aria-label="Principal">
      <a href="#sobre">Sobre</a>
      <a href="#trajetoria">Trajetória</a>
      <a href="#projetos">Projetos</a>
      <a href="#skills">Skills</a>
      <Button href="#contato" label="Contato" />
    </nav>
  )
}

function HeroContent() {
  return (
    <div className="intro">
      <p data-reveal className="hello">Olá, eu sou</p>
      <h1 id="name" data-reveal>Marcos<br />Mendes<span>.</span></h1>
      <div data-reveal><p className="role">FULL STACK DEVELOPER</p></div>
      <p data-reveal className="description">
        Desenvolvendo soluções digitais que conectam ideias, pessoas e negócios.
      </p>
      <div data-reveal className="actions flex items-center">
        <Button href="#projetos" label="ver projetos" />
        <Button href="#sobre" label="Sobre mim" outline />
      </div>
    </div>
  )
}

export default function HeroSection() {
  const root = useRef<HTMLElement>(null)
  useHeroMotion(root)
  return (
    <section className="hero" ref={root} aria-labelledby="name">
      <div className="stage">
        <Navbar />
        <HeroContent />
        <HeroCharacter />
      </div>
    </section>
  )
}
