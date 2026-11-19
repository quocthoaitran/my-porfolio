export interface ParsedStat {
  prefix: string
  number: number
  decimals: number
  suffix: string
}

/**
 * Splits a CMS stat ("6+ yrs", "$2.5k", "1M+") around its first numeric run so
 * only the number ticks and the text either side stays put. No number → null,
 * and the caller shows the value as plain text.
 */
export function parseStat(value: string): ParsedStat | null {
  const match = /(\d+)(?:\.(\d+))?/.exec(value)
  if (!match) return null
  const start = match.index
  const end = start + match[0].length
  return {
    prefix: value.slice(0, start),
    number: Number(match[0]),
    decimals: match[2]?.length ?? 0,
    suffix: value.slice(end),
  }
}
