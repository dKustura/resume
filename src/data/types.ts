import type { ImageMetadata } from 'astro'

export type IconType =
  | 'legal'
  | 'software'
  | 'communications'
  | 'automotive'
  | 'healthcare'
  | 'cloud'

export interface Bullet {
  text: string
  /** Tech from the role's list that this line shows in use; picking it in the Technologies filter marks the line */
  tech?: string[]
}

export interface ExperienceRole {
  role: string
  period: string
  tech?: string[]
  bullets?: Bullet[]
}

export interface ExperienceEntry {
  company: string
  companyUrl: string
  iconType: IconType
  note?: string
  roles: ExperienceRole[]
}

export interface ProjectEntry {
  title: string
  description?: string
  period: string
  tech?: string[]
  link?: string
}

export interface ResearchEntry {
  title: string
  link: string
  subtitle?: string
  description?: string
  period: string
  tech?: string[]
}

export interface EducationEntry {
  degree: string
  school: string
  period: string
}

export interface TechItem {
  name: string
  /** simple-icons slug, e.g. "nextdotjs" */
  icon: string | null
}

export interface TechGroup {
  label: string
  items: TechItem[]
}

export interface Personal {
  name: string
  title: string
  summary: string
  /** Phrases in the summary that get emphasis; each must match its text exactly */
  summaryHighlights: string[]
  location: string
  email: string
  linkedin: string
  github: string
  avatar: ImageMetadata
  interests: readonly (string | { label: string; url: string })[]
}
