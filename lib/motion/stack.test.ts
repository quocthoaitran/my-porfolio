import { describe, expect, it } from 'vitest'
import { projectAddress, stackPinTop, stackTargetScale } from './stack'

describe('stackTargetScale', () => {
  it('leaves the last card at full size', () => {
    expect(stackTargetScale(2, 3)).toBe(1)
  })

  it('shrinks a card by one step per card stacked over it', () => {
    expect(stackTargetScale(0, 3)).toBeCloseTo(0.92)
  })

  it('never shrinks below 0.8', () => {
    expect(stackTargetScale(0, 10)).toBe(0.8)
  })

  it('keeps a single card at full size', () => {
    expect(stackTargetScale(0, 1)).toBe(1)
  })

  it('honours a custom step', () => {
    expect(stackTargetScale(0, 3, 0.05)).toBeCloseTo(0.9)
  })
})

describe('projectAddress', () => {
  it('shows the host of the project url', () => {
    expect(projectAddress({ title: 'Sell it today', url: 'https://app.sell.it.today/' })).toBe('app.sell.it.today')
  })

  it('drops the path and keeps a port', () => {
    expect(projectAddress({ title: 'MyTry', url: 'https://mytry.volcanly.me:8443/fr' })).toBe('mytry.volcanly.me:8443')
  })

  it('falls back to the title without a url', () => {
    expect(projectAddress({ title: 'Fulfilment Platform' })).toBe('Fulfilment Platform')
  })

  it('falls back to the title when the CMS url does not parse', () => {
    expect(projectAddress({ title: 'CTOS', url: 'ctoscredit.com.my' })).toBe('CTOS')
  })
})

describe('stackPinTop', () => {
  it('pins under the navbar, one 24px peek lower per card', () => {
    expect(stackPinTop(0, 600, 900)).toBe(88)
    expect(stackPinTop(2, 600, 900)).toBe(136)
  })

  it('pins a card too tall for the room higher, so its bottom edge stays on screen', () => {
    // 900 - 800 - 16 = 84, above the 88 it would otherwise use
    expect(stackPinTop(0, 800, 900)).toBe(84)
  })

  it('goes negative for a card taller than the viewport', () => {
    expect(stackPinTop(1, 773, 768)).toBe(-21)
  })
})
