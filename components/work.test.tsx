import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import type { Project } from '@/lib/types'

import { Work } from './work'

function project(overrides: Partial<Project>): Project {
  return {
    _id: overrides.title ?? 'p',
    title: 'Project',
    meta: 'Client · 2025',
    description: 'What it does.',
    tech: ['Next.js'],
    layout: 'feature',
    order: 0,
    ...overrides,
  }
}

function render(projects: Project[]) {
  const host = document.createElement('div')
  host.innerHTML = renderToStaticMarkup(<Work projects={projects} />)
  return host
}

describe('Work', () => {
  it('keeps the empty-state copy when there are no featured projects', () => {
    const host = render([project({ title: 'Side thing', layout: 'compact' })])
    expect(host.textContent).toContain('Case studies are being written up.')
    expect(host.querySelector('.panel')).toBeNull()
    expect(host.textContent).toContain('Also shipped')
  })

  it('wraps every featured project in one panel card of the stack', () => {
    const host = render([project({ title: 'A' }), project({ title: 'B' }), project({ title: 'C' })])
    const panels = host.querySelectorAll('.panel')
    expect(panels).toHaveLength(3)
    // pinned on desktop with motion allowed only, each 24px lower than the one before
    const cards = [...panels].map((p) => p.parentElement!.parentElement as HTMLElement)
    expect(cards.every((c) => c.className.includes('lg:motion-safe:sticky'))).toBe(true)
    expect(cards.map((c) => c.style.getPropertyValue('--stack-top'))).toEqual(['88px', '112px', '136px'])
  })

  it('links the browser window and shows the host when the project has a url', () => {
    const host = render([project({ title: 'Sell it today', url: 'https://app.sell.it.today/' })])
    const media = host.querySelector('[data-cursor="View"]')
    expect(media?.getAttribute('href')).toBe('https://app.sell.it.today/')
    expect(media?.getAttribute('tabindex')).toBe('-1')
    expect(host.textContent).toContain('app.sell.it.today')
  })

  it('shows the title in the address bar and no View cursor without a url', () => {
    const host = render([project({ title: 'Internal tool' })])
    expect(host.querySelector('[data-cursor]')).toBeNull()
    expect(host.querySelector('.font-mono.truncate, .truncate')?.textContent).toBe('Internal tool')
    expect(host.textContent).not.toContain('Visit live site')
  })
})
