export type NavItem = {
  id: string
  label: string
  href: string
}

export type PracticeArea = {
  id: string
  title: string
  shortDescription: string
  longDescription: string
  icon: string
}

export type Attorney = {
  id: string
  name: string
  role: string
  bio: string
  credentials: string[]
  imageUrl: string
}

export type CaseStudy = {
  id: string
  title: string
  sector: string
  jurisdiction: string
  valueLabel: string
  summary: string
  outcome: string
  imageUrl: string
}

export type Stat = {
  id: string
  value: number
  suffix: string
  prefix?: string
  label: string
}

export type Testimonial = {
  id: string
  quote: string
  author: string
  role: string
  company: string
}

export type TimelineEvent = {
  id: string
  year: string
  title: string
  description: string
}

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export type Office = {
  id: string
  city: string
  address: string
  phone: string
  email: string
  hours: string
}

export type ProcessStep = {
  id: string
  title: string
  description: string
}

export type PhilosophyPillar = {
  id: string
  title: string
  description: string
}
