import { renderToString } from 'react-dom/server'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { usePrefersReducedMotion } from './reduced'

function mockMatchMedia(matches: boolean) {
  let listener: (() => void) | undefined
  const mq = {
    matches,
    addEventListener: (_: string, l: () => void) => (listener = l),
    removeEventListener: () => (listener = undefined),
  }
  vi.stubGlobal('matchMedia', () => mq)
  return {
    set(next: boolean) {
      mq.matches = next
      listener?.()
    },
  }
}

function Probe() {
  return <span>{String(usePrefersReducedMotion())}</span>
}

function mount() {
  const el = document.createElement('div')
  const root = createRoot(el)
  act(() => root.render(<Probe />))
  return { el, root }
}

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

afterEach(() => vi.unstubAllGlobals())

describe('usePrefersReducedMotion', () => {
  it('reports the media query on the client', () => {
    mockMatchMedia(true)
    expect(mount().el.textContent).toBe('true')
  })

  it('follows changes', () => {
    const mm = mockMatchMedia(false)
    const { el } = mount()
    expect(el.textContent).toBe('false')
    act(() => mm.set(true))
    expect(el.textContent).toBe('true')
  })

  it('is false on the server even when the user prefers reduced motion', () => {
    mockMatchMedia(true)
    expect(renderToString(<Probe />)).toContain('false')
  })
})
