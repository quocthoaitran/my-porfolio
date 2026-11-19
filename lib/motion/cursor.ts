export type CursorLabel = 'View' | 'Drag' | 'Copy'

const LABELS: readonly string[] = ['View', 'Drag', 'Copy']

/**
 * Label for the context cursor, from the nearest `[data-cursor]` ancestor.
 * Unknown values and text fields (native caret wins) give null.
 */
export function cursorLabelFor(target: Element | null): CursorLabel | null {
  if (!target) return null
  const field = target.closest('input, textarea, [contenteditable]')
  const host = target.closest('[data-cursor]')
  if (!host) return null
  // a text field nested inside the label host is closer, so it wins
  if (field && host.contains(field)) return null
  const value = host.getAttribute('data-cursor') ?? ''
  return LABELS.includes(value) ? (value as CursorLabel) : null
}
