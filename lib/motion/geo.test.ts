import { describe, expect, it } from 'vitest'
import { CLIENT_LOCATIONS, toCobeMarkers, wordOpacity } from './geo'

describe('toCobeMarkers', () => {
  it('maps every location, home first and larger', () => {
    const markers = toCobeMarkers(CLIENT_LOCATIONS)
    expect(markers).toHaveLength(6)
    expect(markers[0]).toEqual({ location: [16.0544, 108.2022], size: 0.1 })
    expect(markers.slice(1).every((m) => m.size === 0.05)).toBe(true)
  })
})

describe('wordOpacity', () => {
  it('stays dim before the word window', () => {
    expect(wordOpacity(0, 0, 4)).toBe(0.2)
    expect(wordOpacity(0.5, 3, 4)).toBe(0.2)
  })
  it('lights over its window', () => {
    expect(wordOpacity(0.125, 0, 4)).toBeCloseTo(0.6)
    expect(wordOpacity(0.25, 0, 4)).toBe(1)
  })
  it('is fully lit at the end', () => {
    expect(wordOpacity(1, 3, 4)).toBe(1)
  })
})
