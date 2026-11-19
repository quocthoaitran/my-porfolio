import type { Options as ConfettiOptions } from 'canvas-confetti'

/**
 * Magic UI Confetti, cut down to its button burst: fires from the centre of
 * `target` on canvas-confetti's shared full-window canvas. The library loads
 * on first use, so it costs nothing until someone actually copies.
 */
export async function burstFrom(target: Element, options: ConfettiOptions = {}) {
  // Measured before the import resolves, while the click position is current.
  const rect = target.getBoundingClientRect()
  const origin = {
    x: (rect.left + rect.width / 2) / window.innerWidth,
    y: (rect.top + rect.height / 2) / window.innerHeight,
  }
  const { default: confetti } = await import('canvas-confetti')
  await confetti({ zIndex: 9999, ...options, origin })
}
