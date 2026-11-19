import { describe, expect, it } from 'vitest'

import { cardTilt, snapIndex } from './carousel'

describe('snapIndex', () => {
  it('stays on the first card at rest', () => {
    expect(snapIndex(-0, 0, 400, 3)).toBe(0)
  })
  it('rounds to the nearest card', () => {
    expect(snapIndex(-620, 0, 400, 3)).toBe(2)
    expect(snapIndex(-450, 0, 400, 3)).toBe(1)
  })
  it('nudges one step in the fling direction', () => {
    expect(snapIndex(-450, -800, 400, 3)).toBe(2)
  })
  it('clamps to the ends', () => {
    expect(snapIndex(-5000, 0, 400, 3)).toBe(2)
    expect(snapIndex(100, 900, 400, 3)).toBe(0)
  })
})

describe('cardTilt', () => {
  it('is flat for the current card', () => {
    expect(cardTilt(0)).toEqual({ rotateY: 0, scale: 1, opacity: 1 })
  })
  it('rotates away from the current card', () => {
    expect(cardTilt(1).rotateY).toBe(-25)
    expect(cardTilt(-1).rotateY).toBe(25)
  })
  it('caps far cards', () => {
    const t = cardTilt(5)
    expect(t.rotateY).toBe(-50)
    expect(t.scale).toBeCloseTo(0.84)
    expect(t.opacity).toBeCloseTo(0.4)
  })
})
