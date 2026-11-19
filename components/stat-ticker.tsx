'use client'

import { useIntroDone } from '@/lib/motion/intro'
import { parseStat } from '@/lib/motion/stat'

import { formatTicker, NumberTicker } from './ui/number-ticker'

/**
 * A hero stat whose number counts up once it is in view. Text around the
 * number ("+ yrs", "$", "M+") stays static; a value with no number at all is
 * shown as is.
 */
export function StatTicker({ value }: { value: string }) {
  const introDone = useIntroDone()
  const stat = parseStat(value)
  if (!stat) return <>{value}</>

  // reserve the final width in mono digits, so "0+" growing to "14+" never nudges the suffix
  const width = formatTicker(stat.number, stat.decimals).length

  return (
    <>
      {/* read once, as written; the ticking copy is visual only */}
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {stat.prefix}
        <NumberTicker
          value={stat.number}
          decimalPlaces={stat.decimals}
          play={introDone}
          // lands after the stats panel has faded in
          delay={0.4}
          className="text-right"
          style={{ minWidth: `${width}ch` }}
        />
        {stat.suffix}
      </span>
    </>
  )
}
