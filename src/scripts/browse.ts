export function initBrowse(): void {
  const catalog = document.querySelector<HTMLElement>('#catalog')
  const search = document.querySelector<HTMLInputElement>('#search')
  const count = document.querySelector<HTMLElement>('#result-count')
  const empty = document.querySelector<HTMLElement>('#empty')
  if (!catalog || !search || !count || !empty) return

  const cards = [...catalog.querySelectorAll<HTMLElement>('[data-skill]')]
  const labels = [...catalog.querySelectorAll<HTMLElement>('[data-group]')]
  const originButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-origin-filter]')]
  const tagButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-tag-filter]')]
  let origin = 'all'
  const tags = new Set<string>()

  const apply = () => {
    const query = search.value.trim().toLowerCase()
    const visibleByGroup = new Map<string, number>()
    let shown = 0
    for (const card of cards) {
      const haystack = card.dataset.search ?? ''
      const cardOrigin = card.dataset.origin ?? ''
      const cardTags = (card.dataset.tags ?? '').split(',').filter(Boolean)
      const originOk = origin === 'all' || origin === cardOrigin
      const tagOk = tags.size === 0 || cardTags.some((tag) => tags.has(tag))
      const searchOk = query.length === 0 || haystack.includes(query)
      const visible = originOk && tagOk && searchOk
      card.hidden = !visible
      if (visible) {
        shown += 1
        visibleByGroup.set(cardOrigin, (visibleByGroup.get(cardOrigin) ?? 0) + 1)
      }
    }
    for (const label of labels) {
      const group = label.dataset.group ?? ''
      label.hidden = (visibleByGroup.get(group) ?? 0) === 0
    }
    count.textContent = shown === 1 ? '1 skill' : `${shown} skills`
    empty.hidden = shown !== 0
  }

  originButtons.forEach((button) => {
    button.addEventListener('click', () => {
      origin = button.dataset.originFilter ?? 'all'
      for (const candidate of originButtons) {
        candidate.setAttribute('aria-pressed', candidate === button ? 'true' : 'false')
      }
      apply()
    })
  })

  tagButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const tag = button.dataset.tagFilter
      if (!tag) return
      if (tags.has(tag)) tags.delete(tag)
      else tags.add(tag)
      button.setAttribute('aria-pressed', tags.has(tag) ? 'true' : 'false')
      apply()
    })
  })

  search.addEventListener('input', apply)
  apply()
}
