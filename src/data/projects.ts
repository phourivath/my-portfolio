// review before publishing; one entry below is client/employer work,
// so keep the description generic unless confirmed it's okay to name the client.
export interface Project {
  title: string
  description: string
  tech: string[]
  status: 'in-progress' | 'archived' | 'shipped'
  links: { label: string; href: string }[]
  image?: string
}

export const projects: Project[] = [
  {
    title: 'CMS Platform',
    description:
      'Admin CMS and public site for the National Bank of Cambodia — backend content modeling, image pipeline, and page-builder UX.',
    tech: ['Laravel', 'Inertia.js', 'Next.js', 'TypeScript'],
    status: 'in-progress',
    links: [],
  },
  {
    title: 'ACET — Automated Cryptography Evaluation Tool',
    description:
      'A benchmarking and validation tool for cryptographic algorithm implementations, with a modular provider architecture (isolated classloading, provider registry) and CAVP-style validation.',
    tech: ['Java', 'Spring Boot', 'TypeScript', 'React', 'Tanstack'],
    status: 'archived',
    links: [],
  },
  {
    title: 'BB84 QKD Simulator',
    description:
      "An educational, interactive simulator of the BB84 quantum key distribution protocol, built to make the protocol's logic visible step by step.",
    tech: ['TypeScript', 'React'],
    status: 'archived',
    links: [],
  },
]
