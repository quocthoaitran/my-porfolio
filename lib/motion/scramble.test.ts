import { describe, expect, it } from 'vitest'

import { scrambleFrame } from './scramble'

const first = () => 0

describe('scrambleFrame', () => {
  it('scrambles every letter at the start', () => {
    expect(scrambleFrame('Terms', 0, first)).toBe('aaaaa')
  })

  it('reveals left to right as progress grows', () => {
    expect(scrambleFrame('Terms', 0.4, first)).toBe('Teaaa')
    expect(scrambleFrame('Terms', 1, first)).toBe('Terms')
  })

  it('keeps spaces and punctuation in place', () => {
    expect(scrambleFrame('Terms of use.', 0, first)).toBe('aaaaa aa aaa.')
  })

  it('clamps progress', () => {
    expect(scrambleFrame('Map', 2, first)).toBe('Map')
    expect(scrambleFrame('Map', -1, first)).toBe('aaa')
  })
})
