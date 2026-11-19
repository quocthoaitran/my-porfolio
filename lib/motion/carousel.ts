const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

const FLING_VELOCITY = 500

/**
 * Card index a drag should settle on. `offsetX` is the track's x at release
 * (negative when dragged left); a fast fling nudges one extra step.
 */
export function snapIndex(offsetX: number, velocityX: number, cardWidth: number, count: number): number {
  if (count <= 0 || cardWidth <= 0) return 0
  let index = Math.round(-offsetX / cardWidth)
  if (Math.abs(velocityX) > FLING_VELOCITY) index += velocityX < 0 ? 1 : -1
  // + 0 normalises -0 so callers can compare with Object.is
  return clamp(index, 0, count - 1) + 0
}

/** Perspective styling for a card `distance` slots away from the current one. */
export function cardTilt(distance: number): { rotateY: number; scale: number; opacity: number } {
  const far = Math.min(Math.abs(distance), 2)
  return {
    rotateY: clamp(-distance * 25, -50, 50) + 0,
    scale: 1 - far * 0.08,
    opacity: 1 - far * 0.3,
  }
}
