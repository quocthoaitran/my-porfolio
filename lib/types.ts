import type { SanityImageSource } from '@sanity/image-url'

export type Accent = 'blue' | 'magenta' | 'cyan' | 'amber' | 'violet'
export type IconName = 'grid' | 'code' | 'bolt' | 'shield' | 'layers'

export interface Stat {
  label: string
  value: string
}

export interface SiteSettings {
  name: string
  /** English name, shown beside the full name. */
  nickname?: string
  role: string
  initials: string
  location: string
  timezone: string
  email: string
  phone: string
  phoneHref: string
  github: string
  linkedin: string
  resumeUrl: string
  avatar?: SanityImageSource | null
  /** Local portrait in public/, used when the CMS has no avatar. */
  portraitUrl?: string
  availability: string
  headlineLead: string
  headlineAccent: string
  /** Rotated in after the accent. Empty or missing: the accent stays put. */
  headlineAccentAlternates?: string[]
  headlineTail: string
  intro: string
  stats: Stat[]
  stack: string[]
  seoTitle: string
  seoDescription: string
  seoKeywords: string[]
  siteUrl: string
  ogImage: string | null
  seoLinks: string[]
}

export interface Project {
  _id: string
  title: string
  meta: string
  description: string
  tech: string[]
  cover?: SanityImageSource | null
  /** Local fallback image (public/), used when the CMS has no cover uploaded. */
  coverUrl?: string
  coverAlt?: string
  url?: string
  layout: 'feature' | 'compact'
  order: number
}

export interface Capability {
  _id: string
  title: string
  description: string
  icon: IconName
  accent: Accent
  tags: string[]
  featured: boolean
  order: number
}

export interface Experience {
  _id: string
  role: string
  period: string
  current: boolean
  description: string
  accent: Accent
  order: number
}

export interface Testimonial {
  _id: string
  quote: string
  author: string
  context: string
  initials: string
  avatar?: SanityImageSource | null
  accent: Accent
  order: number
}

export interface SiteContent {
  settings: SiteSettings
  capabilities: Capability[]
  projects: Project[]
  experience: Experience[]
  testimonials: Testimonial[]
  source: 'cms' | 'fallback'
}
