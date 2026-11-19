import { clsx, type ClassValue } from 'clsx'

/**
 * Plain class joiner. tailwind-merge was dropped: it shipped ~7KB of rules to
 * the browser, and no call site passes a class that must override another.
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}
