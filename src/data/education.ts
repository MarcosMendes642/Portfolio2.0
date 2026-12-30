export interface Education {
  id: string
  institution: string
  logo?: string
  course: string
  period: string
  status: string
  knowledge: readonly string[]
}

// Adicione primeiro a formação mais recente.
export const education: readonly Education[] = [
  {
    id: 'faetec-informatica-para-internet-2024',
    institution: 'FAETEC — Fundação de Apoio à Escola Técnica',
    course: 'Técnico em Informática para Internet',
    period: '2024 – 2026',
    status: 'Concluído',
    knowledge: [
      'Lógica de programação e resolução de problemas.',
      'Desenvolvimento de aplicações web e uso de bancos de dados.',
      'Fundamentos de desenvolvimento Full Stack aplicados em projetos práticos.',
    ],
  },
]
