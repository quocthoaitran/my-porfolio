export type ClientLocation = { name: string; lat: number; lng: number; home?: true }

/** Da Nang is home; the rest are the regions clients came from (see the résumé). */
export const CLIENT_LOCATIONS: ClientLocation[] = [
  { name: 'Da Nang', lat: 16.0544, lng: 108.2022, home: true },
  { name: 'London', lat: 51.5072, lng: -0.1276 },
  { name: 'Paris', lat: 48.8566, lng: 2.3522 },
  { name: 'Kuala Lumpur', lat: 3.139, lng: 101.6869 },
  { name: 'Melbourne', lat: -37.8136, lng: 144.9631 },
  { name: 'Hong Kong', lat: 22.3193, lng: 114.1694 },
]

/** cobe markers; home is drawn larger so it reads as the origin. */
export function toCobeMarkers(locs: ClientLocation[]): { location: [number, number]; size: number }[] {
  return locs.map((l) => ({ location: [l.lat, l.lng], size: l.home ? 0.1 : 0.05 }))
}

/** Word `index` of `count` lights across its slice of the paragraph's scroll progress. */
export function wordOpacity(progress: number, index: number, count: number): number {
  const start = index / count
  const t = (progress - start) / (1 / count)
  return Math.min(1, Math.max(0.2, 0.2 + 0.8 * t))
}
