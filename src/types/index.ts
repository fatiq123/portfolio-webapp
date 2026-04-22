export interface Project {
  slug: string
  name: string
  shortDescription: string
  fullDescription: string
  techStack: string[]
  features: string[]
  githubUrl: string
  category: string
}

export interface Skill {
  name: string
  category: string
}

export interface NavLink {
  label: string
  href: string
}
