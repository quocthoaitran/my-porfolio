/** A grid cell as column/row indices. */
export interface Cell {
  col: number
  row: number
}

/**
 * The grid cell under a pointer. `rect` is the grid's on-screen box and
 * `layoutWidth` its untransformed width, so a parent `scale()` (the CTA slab
 * grows in on scroll) still maps the pointer to the right square.
 * Null when the pointer is outside the box.
 */
export function cellAt(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  layoutWidth: number,
  size: number,
): Cell | null {
  const x = clientX - rect.left
  const y = clientY - rect.top
  if (x < 0 || y < 0 || x >= rect.width || y >= rect.height || layoutWidth <= 0) return null
  const scale = rect.width / layoutWidth
  return { col: Math.floor(x / scale / size), row: Math.floor(y / scale / size) }
}
