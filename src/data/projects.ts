export const categories = ['Full Stack', 'Front-end', 'Back-end', 'Dados'] as const
export type Category = typeof categories[number]
export type ProjectFilter = 'Todos' | Category

export interface Project {
  id: number
  slug: string
  title: string
  description: string
  longDescription: string
  category: Category
  technologies: readonly string[]
  image: string
  imageType?: 'screenshot' | 'banner'
  githubUrl?: string
  liveUrl?: string
  detailsUrl?: string
  featured: boolean
  year?: number
}

export const projects: readonly Project[] = [
  {
    id: 1,
    slug: 'divide-aqui-frontend',
    title: 'DivideAqui Front-end',
    category: 'Front-end',
    description: 'Interface para dividir despesas em grupo, convidar participantes e acompanhar quem deve pagar a quem.',
    longDescription: 'Na aplicação web, cada grupo pode registrar gastos compartilhados, gerar cobranças e consultar o histórico de pagamentos.',
    technologies: ['React', 'TypeScript', 'Vite', 'GSAP'],
    image: '/images/DivideFront.png',
    imageType: 'screenshot',
    githubUrl: 'https://github.com/DivideAqui/DivideAqui-Frontend',
    liveUrl: 'https://divide-aqui.vercel.app/',
    featured: true,
  },
  {
    id: 2,
    slug: 'divide-aqui-backend',
    title: 'DivideAqui Back-end',
    category: 'Back-end',
    description: 'API que autentica usuários, organiza grupos e mantém o histórico das despesas compartilhadas.',
    longDescription: 'O servidor recebe as requisições do DivideAqui, aplica as regras de negócio e usa o Prisma para armazenar os dados no PostgreSQL.',
    technologies: ['Node.js', 'Express', 'Prisma', 'PostgreSQL'],
    image: '/projects/divide-aqui-back.webp',
    githubUrl: 'https://github.com/DivideAqui/DivideAqui-Backend',
    liveUrl: 'https://divide-aqui-backend.vercel.app/',
    featured: true,
  },
]

export const filters: readonly ProjectFilter[] = [
  'Todos', ...categories.filter(category => projects.some(project => project.category === category)),
]

export function filterProjects(filter: ProjectFilter) {
  return projects.filter(project => filter === 'Todos' || project.category === filter)
}
