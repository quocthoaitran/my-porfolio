'use client'

import { memo, useEffect, useState } from 'react'

const TIME_ZONE = 'Asia/Ho_Chi_Minh'

function format(date: Date) {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: TIME_ZONE,
  }).format(date)
}

/**
 * Live clock for Da Nang. Renders a fixed-width placeholder on the server so
 * hydration never mismatches, then ticks on the minute boundary.
 */
export const LocalTime = memo(function LocalTime({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(format(new Date()))
    tick()
    // align to the next minute boundary, then tick every 60s
    let interval: ReturnType<typeof setInterval> | undefined
    const timeout = setTimeout(() => {
      tick()
      interval = setInterval(tick, 60_000)
    }, 60_000 - (Date.now() % 60_000))

    return () => {
      clearTimeout(timeout)
      if (interval) clearInterval(interval)
    }
  }, [])

  return (
    <time className={`tabular-nums ${className ?? ''}`}>
      {time ?? '--:--'}
    </time>
  )
})
