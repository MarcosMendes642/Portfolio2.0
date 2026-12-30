export interface Certification {
  id: string
  title: string
  issuer: string
  date?: string
  credentialUrl?: string
}

export const certifications: readonly Certification[] = []
