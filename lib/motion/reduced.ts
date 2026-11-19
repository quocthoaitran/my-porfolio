import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

// Module scope so the subscription identity is stable across renders.
function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

/**
 * Hydration-safe reduced-motion flag. Motion's own `useReducedMotion` reads the
 * real media query on the first client render, so values bound through `style`
 * differ from the server HTML and React never patches them. This one reports
 * `false` during hydration, then re-renders with the real value.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  )
}
