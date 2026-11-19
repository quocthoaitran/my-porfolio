'use client'

import { Check, Copy, WarningCircle } from '@phosphor-icons/react/ssr'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { usePrefersReducedMotion } from '@/lib/motion/reduced'

import { SNAPPY } from './motion'
import { burstFrom } from './ui/confetti'

// A small burst in the slab's own palette: ember, its lighter tint, white.
const BURST = {
  particleCount: 40,
  spread: 60,
  colors: ['#e0592a', '#ec6a3c', '#ffffff'],
  disableForReducedMotion: true,
}

type Status = 'idle' | 'copied' | 'error'

const LABEL: Record<Status, string> = {
  idle: 'Copy address',
  copied: 'Copied',
  error: 'Copy blocked. Select it instead',
}

/** Copies the address with a visible confirm, and says so when the browser refuses. */
export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (status === 'idle') return
    const id = setTimeout(() => setStatus('idle'), 2400)
    return () => clearTimeout(id)
  }, [status])

  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    // React clears currentTarget once the handler returns, before the await resolves.
    const button = event.currentTarget
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
      // Decoration only: a failed burst must not turn a successful copy into an error.
      if (!reduced) burstFrom(button, BURST).catch(() => {})
    } catch {
      setStatus('error')
    }
  }

  const Icon = status === 'copied' ? Check : status === 'error' ? WarningCircle : Copy

  return (
    <motion.button
      type="button"
      onClick={copy}
      data-cursor="Copy"
      whileTap={{ scale: 0.97 }}
      transition={SNAPPY}
      className="btn-glass-dark inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs transition-colors"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={status}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className={`inline-flex items-center gap-2 ${status === 'copied' ? 'text-ember' : ''}`}
        >
          <Icon className="h-3.5 w-3.5" />
          {LABEL[status]}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {status === 'copied' ? 'Email address copied' : status === 'error' ? 'Could not copy the email address' : ''}
      </span>
    </motion.button>
  )
}
