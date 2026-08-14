export function StackMarquee({ stack }: { stack: string[] }) {
  // duplicated once so the -50% translation loops seamlessly
  const items = [...stack, ...stack]

  return (
    <section id="stack" className="mx-auto max-w-[1280px] px-6 pb-4">
      <p className="label-caps faint mb-4 text-center">Daily toolkit</p>
      <div className="marquee glass px-4 py-4">
        <div className="marquee-track">
          {items.map((item, i) => (
            <span
              key={`${item}-${i}`}
              aria-hidden={i >= stack.length}
              className="muted whitespace-nowrap rounded-[0.75rem] px-4 py-2 font-mono text-sm"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
