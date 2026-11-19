import { act } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { NumberTicker } from './number-ticker'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

function stubBrowser({ reduced }: { reduced: boolean }) {
  vi.stubGlobal('matchMedia', () => ({ matches: reduced, addEventListener() {}, removeEventListener() {} }))
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
}

function hydrate(value: number) {
  const el = document.createElement('div')
  el.innerHTML = renderToString(<NumberTicker value={value} />)
  act(() => {
    hydrateRoot(el, <NumberTicker value={value} />)
  })
  return el
}

afterEach(() => vi.unstubAllGlobals())

describe('NumberTicker', () => {
  it('server-renders the final value', () => {
    expect(renderToString(<NumberTicker value={14} />)).toContain('>14<')
  })

  it('rewinds to 0 on the client, ready to count up', () => {
    stubBrowser({ reduced: false })
    expect(hydrate(14).textContent).toBe('0')
  })

  it('keeps the final value under reduced motion', () => {
    // hydration runs with reduced = false (server snapshot), then re-renders with the real value
    stubBrowser({ reduced: true })
    expect(hydrate(14).textContent).toBe('14')
  })
})
