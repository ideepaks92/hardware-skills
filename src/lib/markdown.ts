import fs from 'node:fs'
import path from 'node:path'
import MarkdownIt from 'markdown-it'
import type { Skill } from './catalog'

const markdown = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: false,
})

const renderLink =
  markdown.renderer.rules.link_open ??
  ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

markdown.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  tokens[idx].attrSet('rel', 'noreferrer')
  const href = tokens[idx].attrGet('href') ?? ''
  if (href.startsWith('http://') || href.startsWith('https://')) {
    tokens[idx].attrSet('target', '_blank')
  }
  return renderLink(tokens, idx, options, env, self)
}

export function readSkillMarkdown(skill: Skill): string {
  return fs.readFileSync(path.join(process.cwd(), skill.markdownPath), 'utf8')
}

export function splitFrontmatter(source: string): { frontmatter: string | null; body: string } {
  if (!source.startsWith('---\n') && !source.startsWith('---\r\n')) {
    return { frontmatter: null, body: source }
  }
  const match = source.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/)
  if (!match) return { frontmatter: null, body: source }
  const frontmatter = match[0].replace(/^---\r?\n/, '').replace(/\r?\n---\r?\n?$/, '')
  return { frontmatter, body: source.slice(match[0].length) }
}

function rewriteRelativeLinks(body: string, sourceDirUrl: string): string {
  const base = sourceDirUrl.endsWith('/') ? sourceDirUrl : `${sourceDirUrl}/`
  return body.replace(/\]\(([^)\s]+)(\s+"[^"]*")?\)/g, (full, href: string, title: string | undefined) => {
    if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#') || href.startsWith('mailto:')) {
      return full
    }
    const hashIndex = href.indexOf('#')
    const pathPart = hashIndex === -1 ? href : href.slice(0, hashIndex)
    const hash = hashIndex === -1 ? '' : href.slice(hashIndex)
    let absolute: string
    try {
      absolute = new URL(pathPart, base).toString()
    } catch {
      return full
    }
    return `](${absolute}${hash}${title ?? ''})`
  })
}

export function renderSkillBody(skill: Skill, source: string): { html: string; hasFrontmatter: boolean } {
  const { frontmatter, body } = splitFrontmatter(source)
  const linked = rewriteRelativeLinks(body, skill.sourceDirUrl)
  return { html: markdown.render(linked), hasFrontmatter: frontmatter !== null }
}
