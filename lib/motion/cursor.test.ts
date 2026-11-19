import { describe, expect, it } from 'vitest'
import { cursorLabelFor } from './cursor'

function mount(html: string) {
  document.body.innerHTML = html
}

describe('cursorLabelFor', () => {
  it('reads the nearest data-cursor ancestor', () => {
    mount('<div data-cursor="View"><span id="a"></span></div>')
    expect(cursorLabelFor(document.getElementById('a'))).toBe('View')
  })

  it('returns null for unknown values', () => {
    mount('<div data-cursor="Nope"><span id="a"></span></div>')
    expect(cursorLabelFor(document.getElementById('a'))).toBeNull()
  })

  it('returns null when a text field is closer than the label', () => {
    mount('<div data-cursor="Copy"><input id="b"></div>')
    expect(cursorLabelFor(document.getElementById('b'))).toBeNull()
  })

  it('returns null for a null target', () => {
    expect(cursorLabelFor(null)).toBeNull()
  })
})
