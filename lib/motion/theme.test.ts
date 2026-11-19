import { describe, expect, it } from 'vitest'

import { revealRadius } from './theme'

describe('revealRadius', () => {
  it('measures to the farthest corner from the top-left', () => {
    expect(revealRadius(0, 0, 300, 400)).toBe(500)
  })
  it('measures from the centre to any corner', () => {
    expect(revealRadius(150, 200, 300, 400)).toBe(250)
  })
  it('measures from the top-right', () => {
    expect(revealRadius(300, 0, 300, 400)).toBe(500)
  })
})
