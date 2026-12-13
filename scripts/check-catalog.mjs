import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const disciplines = new Set([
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
])

export function loadCatalog() {
  const catalogPath = path.join(root, 'data', 'skills.json')
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'))
  if (!Array.isArray(catalog.skills) || catalog.skills.length === 0) {
    throw new Error('data/skills.json has no skills')
  }
  const slugs = new Set()
  for (const skill of catalog.skills) {
    if (!skill.slug || slugs.has(skill.slug)) {
      throw new Error(`Missing or duplicate slug: ${skill.slug}`)
    }
    slugs.add(skill.slug)
    if (skill.origin !== 'in-house' && skill.origin !== 'community') {
      throw new Error(`${skill.slug} has unknown origin ${skill.origin}`)
    }
    if (!Array.isArray(skill.tags) || skill.tags.length === 0) {
      throw new Error(`${skill.slug} needs tags`)
    }
    for (const tag of skill.tags) {
      if (!disciplines.has(tag)) throw new Error(`${skill.slug} has unknown tag ${tag}`)
    }
    if (!skill.markdownPath || !skill.githubUrl || !skill.rawUrl) {
      throw new Error(`${skill.slug} is missing markdownPath, githubUrl, or rawUrl`)
    }
    const full = path.join(root, skill.markdownPath)
    if (!fs.existsSync(full)) throw new Error(`${skill.slug} missing file ${skill.markdownPath}`)
    const text = fs.readFileSync(full, 'utf8')
    if (text.trim().length < 40) throw new Error(`${skill.slug} markdown is empty`)
    if (skill.slug === 'fea' && !text.startsWith('# FEA skills (general), v1')) {
      throw new Error('FEA skill was modified; it must stay verbatim')
    }
    if (skill.slug === 'pcb-design-review-release' && !text.startsWith('---')) {
      throw new Error('PCB skill is missing its frontmatter')
    }
  }
  return catalog
}

export function copyBundledMarkdown(catalog = loadCatalog()) {
  const outDir = path.join(root, 'public', 'md')
  fs.mkdirSync(outDir, { recursive: true })
  for (const skill of catalog.skills) {
    const text = fs.readFileSync(path.join(root, skill.markdownPath))
    fs.writeFileSync(path.join(outDir, `${skill.slug}.md`), text)
  }
  return catalog.skills.length
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)
if (isDirectRun) {
  const count = copyBundledMarkdown()
  console.log(`Catalog ok. Bundled ${count} skill files into public/md.`)
}
