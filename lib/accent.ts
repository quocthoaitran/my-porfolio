import type { Accent } from './types'

/**
 * Icon / small-text colors. These use the theme-aware ink tokens so cyan and
 * amber stay readable on light surfaces instead of washing out.
 */
export const accentVar: Record<Accent, string> = {
  blue: 'var(--ink-a)',
  magenta: 'var(--ink-b)',
  cyan: 'var(--ink-c)',
  amber: 'var(--ink-d)',
  violet: 'var(--ink-e)',
}

/** Saturated source hues — for fills, dots and glows, never for small text. */
export const accentGlow: Record<Accent, string> = {
  blue: 'var(--grad-a)',
  magenta: 'var(--grad-b)',
  cyan: 'var(--grad-c)',
  amber: 'var(--grad-d)',
  violet: 'var(--grad-e)',
}

export const accentWash: Record<Accent, string> = {
  blue: 'linear-gradient(135deg, rgba(0,128,255,.22), rgba(255,20,147,.18))',
  magenta: 'linear-gradient(135deg, rgba(255,20,147,.2), rgba(255,176,32,.18))',
  cyan: 'linear-gradient(135deg, rgba(0,255,255,.2), rgba(139,92,246,.2))',
  amber: 'linear-gradient(135deg, rgba(255,176,32,.22), rgba(0,128,255,.18))',
  violet: 'linear-gradient(135deg, rgba(139,92,246,.22), rgba(0,255,255,.18))',
}

/** Deterministic gradient wash for project placeholders, keyed by index. */
export const placeholderWash = [
  'radial-gradient(120% 90% at 10% 10%, rgba(0,128,255,.5), transparent 60%), radial-gradient(90% 80% at 90% 80%, rgba(255,20,147,.45), transparent 62%)',
  'radial-gradient(110% 90% at 85% 15%, rgba(255,176,32,.45), transparent 58%), radial-gradient(100% 90% at 15% 85%, rgba(139,92,246,.5), transparent 60%)',
  'radial-gradient(100% 90% at 20% 20%, rgba(0,255,255,.42), transparent 58%), radial-gradient(110% 90% at 90% 90%, rgba(0,128,255,.5), transparent 62%)',
  'radial-gradient(110% 90% at 80% 20%, rgba(255,20,147,.45), transparent 58%), radial-gradient(100% 90% at 10% 90%, rgba(0,255,255,.4), transparent 60%)',
]
