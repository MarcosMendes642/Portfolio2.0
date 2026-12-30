import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import './globals.css'

const outfit = localFont({
  src: './outfit-latin.woff2',
  weight: '100 900',
  display: 'swap',
})

// Next.js reads metadata from the route layout.
// oxlint-disable-next-line react/only-export-components
export const metadata = {
  title: 'Marcos Mendes | Full Stack Developer',
  description: 'Desenvolvendo soluções digitais que conectam ideias, pessoas e negócios.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR" data-scroll-behavior="smooth"><body className={outfit.className}>{children}</body></html>
}
