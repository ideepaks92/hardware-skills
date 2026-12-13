export function bindSkillVisuals(root: ParentNode = document): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const figures = [...root.querySelectorAll<HTMLElement>('[data-visual]')]
  if (reduce || figures.length === 0) return

  const sync = (figure: HTMLElement) => {
    const live = figure.dataset.inview === '1' || figure.matches(':hover')
    figure.classList.toggle('is-live', live)
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const figure = entry.target as HTMLElement
        figure.dataset.inview = entry.isIntersecting ? '1' : '0'
        sync(figure)
      }
    },
    { threshold: 0.35 },
  )

  for (const figure of figures) {
    observer.observe(figure)
    figure.addEventListener('mouseenter', () => sync(figure))
    figure.addEventListener('mouseleave', () => sync(figure))
  }
}
