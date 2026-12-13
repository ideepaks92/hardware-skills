import catalogFile from '../../data/skills.json'

export const DISCIPLINES = [
  'PCB',
  'Mechanical',
  'FEA',
  'CAD',
  'Manufacturing',
  'Embedded',
  'Robotics',
  'Simulation',
  'Test',
  'GD&T',
  'Datasheets',
] as const

export type Discipline = (typeof DISCIPLINES)[number]
export type Origin = 'in-house' | 'community'

export interface Skill {
  slug: string
  title: string
  summary: string
  tags: Discipline[]
  origin: Origin
  author: string
  authorUrl: string
  license: string
  githubUrl: string
  repoUrl: string
  rawUrl: string
  sourceDirUrl: string
  markdownPath: string
  upstreamName: string
}

function isDiscipline(tag: string): tag is Discipline {
  return (DISCIPLINES as readonly string[]).includes(tag)
}

function isOrigin(value: string): value is Origin {
  return value === 'in-house' || value === 'community'
}

export function loadSkills(): Skill[] {
  const slugs = new Set<string>()
  return catalogFile.skills.map((entry) => {
    if (slugs.has(entry.slug)) {
      throw new Error(`Duplicate skill slug: ${entry.slug}`)
    }
    slugs.add(entry.slug)
    if (!isOrigin(entry.origin)) {
      throw new Error(`${entry.slug} has unknown origin ${entry.origin}`)
    }
    const tags: Discipline[] = []
    for (const tag of entry.tags) {
      if (!isDiscipline(tag)) throw new Error(`${entry.slug} has unknown tag ${tag}`)
      tags.push(tag)
    }
    const origin = entry.origin
    switch (origin) {
      case 'in-house':
      case 'community':
        break
      default: {
        const neverOrigin: never = origin
        throw new Error(neverOrigin)
      }
    }
    return { ...entry, tags, origin }
  })
}

export function originLabel(origin: Origin): string {
  switch (origin) {
    case 'in-house':
      return 'In-house'
    case 'community':
      return 'Community'
    default: {
      const neverOrigin: never = origin
      return neverOrigin
    }
  }
}

export function searchText(skill: Skill): string {
  const raw = [skill.title, skill.summary, skill.author, skill.upstreamName, skill.slug, ...skill.tags]
    .join(' ')
    .toLowerCase()
  const folded = raw.replace(/&/g, '').replace(/[^a-z0-9]+/g, ' ')
  return `${raw} ${folded}`
}
