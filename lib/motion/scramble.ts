export const SCRAMBLE_CHARS = 'abcdefghijklmnopqrstuvwxyz'

/**
 * One frame of a left-to-right scramble: characters before the reveal point
 * are the real ones, the rest are random picks. Spaces and punctuation stay put
 * so word shapes hold while the letters churn.
 */
export function scrambleFrame(
  text: string,
  progress: number,
  random: () => number = Math.random,
  chars: string = SCRAMBLE_CHARS,
): string {
  const letters = Array.from(text)
  const revealed = Math.min(Math.max(progress, 0), 1) * letters.length
  return letters
    .map((c, i) => (i < revealed || !/\p{L}|\p{N}/u.test(c) ? c : chars[Math.floor(random() * chars.length)]))
    .join('')
}
