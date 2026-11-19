import { describe, expect, it } from 'vitest'
import { parseStat } from './stat'

describe('parseStat', () => {
  it('splits a number from a trailing unit', () => {
    expect(parseStat('6+ yrs')).toEqual({ prefix: '', number: 6, decimals: 0, suffix: '+ yrs' })
  })

  it('keeps a bare plus as the suffix', () => {
    expect(parseStat('14+')).toEqual({ prefix: '', number: 14, decimals: 0, suffix: '+' })
  })

  it('keeps the space before a word suffix', () => {
    expect(parseStat('30 devs')).toEqual({ prefix: '', number: 30, decimals: 0, suffix: ' devs' })
  })

  it('treats a magnitude letter as suffix', () => {
    expect(parseStat('1M+')).toEqual({ prefix: '', number: 1, decimals: 0, suffix: 'M+' })
  })

  it('keeps a prefix and counts decimals', () => {
    expect(parseStat('$2.5k')).toEqual({ prefix: '$', number: 2.5, decimals: 1, suffix: 'k' })
  })

  it('only takes the first numeric run', () => {
    expect(parseStat('3 of 4')).toEqual({ prefix: '', number: 3, decimals: 0, suffix: ' of 4' })
  })

  it('returns null when there is no number', () => {
    expect(parseStat('n/a')).toBeNull()
    expect(parseStat('')).toBeNull()
  })
})
