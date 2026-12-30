import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import JourneySection from '../components/journey/JourneySection'
import { existsSync } from 'node:fs'
import localFont from 'next/font/local'
import ProjectsSection from '../components/projects/ProjectsSection'
import SkillsSection from '../components/SkillsSection'
import ContactSection from '../components/contact/ContactSection'
import Footer from '../components/Footer'

const mono = localFont({
  src: './jetbrains-mono-medium.ttf',
  weight: '500',
  display: 'swap',
  variable: '--project-mono',
  preload: false,
})

export default function Home() {
  const resume = existsSync('public/curriculo.pdf') ? '/curriculo.pdf' : undefined
  return (
    <>
      <main id="topo">
        <HeroSection />
        <AboutSection resume={resume} />
        <JourneySection mono={mono.variable} />
        <ProjectsSection mono={mono.variable} />
        <SkillsSection mono={mono.variable} />
        <ContactSection mono={mono.variable} />
      </main>
      <Footer />
    </>
  )
}
