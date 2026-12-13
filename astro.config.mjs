import { defineConfig } from 'astro/config'
import { copyBundledMarkdown } from './scripts/check-catalog.mjs'

function bundleSkills() {
  return {
    name: 'bundle-skills',
    hooks: {
      'astro:config:setup'() {
        copyBundledMarkdown()
      },
      'astro:build:start'() {
        copyBundledMarkdown()
      },
    },
  }
}

export default defineConfig({
  site: 'https://skills.meche.ai',
  output: 'static',
  integrations: [bundleSkills()],
  build: {
    format: 'directory',
  },
})
