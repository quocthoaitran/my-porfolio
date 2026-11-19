/** Distance from (x, y) to the farthest viewport corner: the circle radius that covers the screen. */
export function revealRadius(x: number, y: number, width: number, height: number): number {
  return Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
}
