import { NAV_OFFSET } from './site'

/** Smallest a card shrinks to, however many cards stack over it. */
const MIN_SCALE = 0.8

/**
 * Scale a stacked card settles at once every later card has slid over it:
 * one `step` smaller per card above, so the pile reads as receding depth.
 */
export function stackTargetScale(index: number, total: number, step = 0.04): number {
  return Math.max(MIN_SCALE, 1 - (total - 1 - index) * step)
}

/** Each pinned card sits this much lower than the one before, leaving a strip of the card beneath. */
export const STACK_PEEK = 24
// breathing room kept under a tall card's bottom edge
const BOTTOM_GAP = 16

/**
 * Sticky `top` for a stacked card: under the navbar, one peek lower per card.
 * A card taller than the room left below that line pins higher instead (even
 * above the viewport), so its last lines and button are readable before the
 * next card covers it, as on a 1024x768 iPad or a 1280x720 laptop.
 */
export function stackPinTop(index: number, cardHeight: number, viewportHeight: number): number {
  return Math.min(NAV_OFFSET + index * STACK_PEEK, viewportHeight - cardHeight - BOTTOM_GAP)
}

/**
 * What the browser mockup's address bar shows: the host of the live site, or
 * the project title when there is no url (or the CMS holds one that is not a
 * full URL), so the bar is never empty and a bad value never throws.
 */
export function projectAddress(project: { title: string; url?: string }): string {
  if (!project.url) return project.title
  try {
    return new URL(project.url).host || project.title
  } catch {
    return project.title
  }
}
