async function readBundled(slug: string): Promise<string> {
  const response = await fetch(`/md/${slug}.md`, { cache: 'force-cache' })
  if (!response.ok) throw new Error(`bundled ${response.status}`)
  return response.text()
}

async function readRemote(rawUrl: string): Promise<string> {
  const response = await fetch(rawUrl)
  if (!response.ok) throw new Error(`remote ${response.status}`)
  return response.text()
}

async function writeClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return
    } catch {
      // Fall through to the selection path when the page is not allowed to write the clipboard.
    }
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.left = '-9999px'
  document.body.appendChild(area)
  area.select()
  const copied = document.execCommand('copy')
  area.remove()
  if (!copied) throw new Error('copy failed')
}

function setButtonState(button: HTMLButtonElement, state: 'idle' | 'done' | 'error', label: string) {
  if (state === 'idle') button.removeAttribute('data-state')
  else button.dataset.state = state
  button.textContent = label
}

export function bindCopyButtons(root: ParentNode = document): void {
  root.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    if (button.dataset.bound === 'true') return
    button.dataset.bound = 'true'
    const idle = button.textContent ?? 'Copy markdown'
    button.addEventListener('click', async () => {
      const actions = button.closest<HTMLElement>('[data-actions]')
      const slug = actions?.dataset.slug
      const rawUrl = actions?.dataset.raw
      if (!slug || !rawUrl) return
      button.disabled = true
      setButtonState(button, 'idle', 'Copying…')
      try {
        let text: string
        try {
          text = await readBundled(slug)
        } catch {
          text = await readRemote(rawUrl)
        }
        if (text.trim().length < 40) throw new Error('empty skill')
        await writeClipboard(text)
        setButtonState(button, 'done', 'Copied')
      } catch {
        setButtonState(button, 'error', 'Copy failed')
      } finally {
        button.disabled = false
        window.setTimeout(() => setButtonState(button, 'idle', idle), 1800)
      }
    })
  })
}
