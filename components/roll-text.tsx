import { cn } from '@/lib/utils'

const STAGGER_MS = 12

// 450ms expo-out. The transform only applies under `motion-safe`, so reduced
// motion keeps the first copy in place and the second hidden below the line.
const CHAR = 'inline-block transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)]'

/**
 * A label that rolls up on hover: the line clips two stacked copies, the first
 * slides out the top while the second rises from below, letter by letter.
 * CSS only, so it renders on the server. Activates from the nearest `.group`
 * ancestor (hover or keyboard focus), so put `group` on the link.
 */
export function RollText({ children, className }: { children: string; className?: string }) {
  // inline-block letters collapse a plain space to nothing
  const chars = Array.from(children, (c) => (c === ' ' ? '\u00a0' : c))

  return (
    // align-top: an overflow-hidden inline-block would otherwise sit on its bottom edge, not the baseline
    <span className={cn('relative inline-block overflow-hidden whitespace-nowrap align-top', className)}>
      {/* one readable label; the split letters would read as separate characters in some screen readers */}
      <span className="sr-only">{children}</span>
      <span data-roll aria-hidden="true" className="block">
        {chars.map((c, i) => (
          <span
            key={i}
            className={`${CHAR} motion-safe:group-hover:-translate-y-full motion-safe:group-focus-visible:-translate-y-full`}
            style={{ transitionDelay: `${i * STAGGER_MS}ms` }}
          >
            {c}
          </span>
        ))}
      </span>
      <span data-roll aria-hidden="true" className="absolute inset-0 block">
        {chars.map((c, i) => (
          <span
            key={i}
            className={`${CHAR} translate-y-full motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-y-0`}
            style={{ transitionDelay: `${i * STAGGER_MS}ms` }}
          >
            {c}
          </span>
        ))}
      </span>
    </span>
  )
}
