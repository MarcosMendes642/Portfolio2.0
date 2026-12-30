import { ArrowUp } from 'lucide-react'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-[#251913] text-[var(--cream)]">
      <div className="mx-auto flex w-[87%] max-w-[1450px] flex-wrap items-center justify-between gap-x-3 border-t border-[#70503c] py-3 text-sm sm:text-base">
        <p className="text-[#c9b4a4]">© {year} Marcos Mendes</p>
        <a href="#topo" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-[var(--mid)] focus-visible:outline-white!">
          Voltar ao topo <ArrowUp size={17} className="text-[var(--accent)]" aria-hidden />
        </a>
      </div>
    </footer>
  )
}
