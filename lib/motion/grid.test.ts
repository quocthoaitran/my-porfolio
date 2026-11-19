import { describe, expect, it } from 'vitest'

import { cellAt } from './grid'

const rect = { left: 100, top: 50, width: 480, height: 240 }

describe('cellAt', () => {
  it('maps a pointer to the 48px square under it', () => {
    expect(cellAt(100, 50, rect, 480, 48)).toEqual({ col: 0, row: 0 })
    expect(cellAt(100 + 100, 50 + 49, rect, 480, 48)).toEqual({ col: 2, row: 1 })
  })

  it('undoes a parent scale', () => {
    // laid out 600px wide, scaled to 480px on screen: 0.8
    expect(cellAt(100 + 96, 50 + 38.4, rect, 600, 48)).toEqual({ col: 2, row: 1 })
  })

  it('is null outside the box', () => {
    expect(cellAt(99, 60, rect, 480, 48)).toBeNull()
    expect(cellAt(200, 50 + 240, rect, 480, 48)).toBeNull()
    expect(cellAt(200, 60, rect, 0, 48)).toBeNull()
  })
})
