import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { RollText } from './roll-text'

function render(label: string) {
  const host = document.createElement('div')
  host.innerHTML = renderToStaticMarkup(<RollText className="extra">{label}</RollText>)
  return host.firstElementChild as HTMLElement
}

describe('RollText', () => {
  it('renders two rolled copies and exposes the label once', () => {
    const root = render('Work')
    const copies = root.querySelectorAll('[data-roll]')
    expect(copies).toHaveLength(2)
    copies.forEach((copy) => expect(copy.getAttribute('aria-hidden')).toBe('true'))
    // the only text outside the hidden copies is the single readable label
    const readable = [...root.children].filter((el) => el.getAttribute('aria-hidden') !== 'true')
    expect(readable.map((el) => el.textContent)).toEqual(['Work'])
    expect(root.className).toContain('extra')
  })

  it('staggers each character by 12ms in both copies', () => {
    const root = render('Feed')
    for (const copy of root.querySelectorAll('[data-roll]')) {
      const delays = [...copy.children].map((c) => (c as HTMLElement).style.transitionDelay)
      expect(delays).toEqual(['0ms', '12ms', '24ms', '36ms'])
    }
  })

  it('keeps spaces visible as non-breaking characters', () => {
    const root = render('Privacy policy')
    const chars = [...root.querySelector('[data-roll]')!.children].map((c) => c.textContent)
    expect(chars[7]).toBe(' ')
    expect(chars).toHaveLength(14)
  })
})
