function Track({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // Two copies side by side; the track slides by exactly one copy (-50%), so
  // the loop is seamless. The second copy is hidden from assistive tech.
  return (
    <div className="marquee-mask flex overflow-hidden">
      <div className={`marquee-track flex w-max shrink-0 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? 'true' : undefined}>
            {items.map((item) => (
              <li key={item} className="flex items-center">
                <span className="strong whitespace-nowrap px-5 text-2xl font-medium tracking-tight md:px-7 md:text-4xl">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-(--line-strong)" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

/**
 * Toolkit band: the stack as two kinetic rows running in opposite directions.
 * Pure CSS — hover pauses a row, reduced motion stops both.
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
      <div className="flex flex-col gap-3 md:gap-5">
        <Track items={first} />
        <Track items={second.length > 0 ? second : first} reverse />
      </div>
    </section>
  )
}
