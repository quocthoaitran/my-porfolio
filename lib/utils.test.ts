import { describe, expect, it } from 'vitest'
import { cn } from '@/lib/utils'

describe('cn', () => {
  it('joins class names', () => {
    expect(cn('px-2', ['py-1'], { flex: true, hidden: false })).toBe('px-2 py-1 flex')
  })
  it('drops falsy values', () => {
    expect(cn('a', false && 'b', 'c')).toBe('a c')
  })
})
