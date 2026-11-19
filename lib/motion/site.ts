/** Navbar height + gap: anchor targets land this far below the viewport top. */
export const NAV_OFFSET = 88

/** The Sanity Studio manages its own scroll/chrome, so site motion stays off it. */
export function isSiteRoute(pathname: string): boolean {
  return pathname !== '/studio' && !pathname.startsWith('/studio/')
}
