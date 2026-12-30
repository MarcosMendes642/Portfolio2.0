export interface Experience {
  id: string
  company: string
  logo?: string
  role: string
  period: string
  responsibilities: readonly string[]
  technologies: readonly string[]
  results?: readonly string[]
  learnings?: readonly string[]
}

// Adicione primeiro a experiência mais recente.
export const experience: readonly Experience[] = [
  {
    id: 'csn-estagio-2026',
    company: 'Companhia Siderúrgica Nacional (CSN)',
    role: 'Estagiário',
    period: '09/03/2026 – 04/01/2027 (término previsto)',
    responsibilities: [
      'Trabalhar em equipe na resolução de problemas do dia a dia, aplicando conhecimentos da minha formação.',
    ],
    technologies: [],
    learnings: [
      'Aprendi como os processos da empresa orientam o trabalho da equipe.',
      'Desenvolvi habilidades técnicas e interpessoais no ambiente corporativo do setor siderúrgico.',
    ],
  },
]
