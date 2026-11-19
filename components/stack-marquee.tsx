import { ScrollVelocityContainer, ScrollVelocityRow } from '@/components/ui/scroll-based-velocity'

function Items({ items }: { items: string[] }) {
  return (
    <ul className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className="strong whitespace-nowrap px-5 text-2xl font-medium tracking-tight md:px-7 md:text-4xl">
            {item}
          </span>
          <span className="h-1.5 w-1.5 rotate-45 bg-(--line-strong)" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
}

/**
 * Toolkit band: the stack as two rows drifting in opposite directions, speeding
 * up and flipping with scroll velocity. Reduced motion swaps the rows for a
 * static wrapped list via CSS (not the hook) so SSR and client markup match;
 * the hidden rows are display:none, so their rAF loop stays gated off.
 */
export function StackMarquee({ stack }: { stack: string[] }) {
  const half = Math.ceil(stack.length / 2)
  const first = stack.slice(0, half)
  const second = stack.slice(half)

  return (
    <section id="stack" aria-labelledby="stack-title" className="border-y border-(--line) py-10 md:py-14">
      <div className="shell mb-8 flex items-center justify-between gap-4">
        <h2 id="stack-title" className="eyebrow">
          Daily toolkit, front to back
        </h2>
        <p className="meta hidden sm:block">{stack.length} tools in rotation</p>
      </div>
      <ScrollVelocityContainer className="flex flex-col gap-3 motion-reduce:hidden md:gap-5">
        <div className="marquee-mask">
          <ScrollVelocityRow baseVelocity={3} direction={1}>
            <Items items={first} />
          </ScrollVelocityRow>
        </div>
        <div className="marquee-mask">
          <ScrollVelocityRow baseVelocity={3} direction={-1}>
            <Items items={second.length > 0 ? second : first} />
          </ScrollVelocityRow>
        </div>
      </ScrollVelocityContainer>
      <ul className="shell hidden flex-wrap gap-x-6 gap-y-2 text-xl font-medium tracking-tight motion-reduce:flex">
        {stack.map((item) => (
          <li key={item} className="strong">
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}
