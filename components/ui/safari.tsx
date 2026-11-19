import { CaretLeft, CaretRight, LockSimple, Plus, SidebarSimple } from '@phosphor-icons/react/ssr'
import type { HTMLAttributes, ReactNode } from 'react'

import { cn } from '@/lib/utils'

/**
 * Magic UI Safari, rebuilt in HTML on the site tokens. The stock component is a
 * fixed-size SVG with hard-coded greys, Arial in the address bar and a shared
 * `mask` id; here the chrome is a glass toolbar, the address is Geist Mono and
 * truncates, and the screen is a slot so callers can pass next/image, a
 * parallax layer or a skeleton.
 */

type SafariMode = 'default' | 'simple'

export interface SafariProps extends HTMLAttributes<HTMLDivElement> {
  /** Shown in the address bar. */
  url?: string
  /** `simple` drops the toolbar buttons and keeps only the dots and address. */
  mode?: SafariMode
  /** Screen content. The screen is a 16:10 box with `position: relative`. */
  children?: ReactNode
  screenClassName?: string
}

export function Safari({ url, mode = 'default', children, className, screenClassName, ...props }: SafariProps) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-[1.75rem] border border-(--glass-line) bg-(--sunken) shadow-(--glass-shadow)',
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="grid h-11 grid-cols-[1fr_minmax(0,3fr)_1fr] items-center gap-3 border-b border-(--glass-line) bg-(--glass-strong) px-4 text-(--faint)"
      >
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-(--line-strong)" />
            <span className="h-2.5 w-2.5 rounded-full bg-(--line-strong)" />
            <span className="h-2.5 w-2.5 rounded-full bg-(--line-strong)" />
          </span>
          {mode === 'default' && (
            <span className="hidden items-center gap-2 sm:flex">
              <SidebarSimple className="h-3.5 w-3.5" />
              <CaretLeft className="h-3 w-3" />
              <CaretRight className="h-3 w-3 opacity-50" />
            </span>
          )}
        </div>

        <div className="flex h-7 min-w-0 items-center justify-center gap-1.5 rounded-lg bg-(--sunken) px-3">
          <LockSimple weight="fill" className="h-2.5 w-2.5 shrink-0" />
          <span className="truncate font-mono text-[11px] leading-none text-(--muted)">{url}</span>
        </div>

        <div className="flex justify-end">
          {mode === 'default' && <Plus className="hidden h-3.5 w-3.5 sm:block" />}
        </div>
      </div>

      <div className={cn('relative aspect-16/10 overflow-hidden', screenClassName)}>{children}</div>
    </div>
  )
}
