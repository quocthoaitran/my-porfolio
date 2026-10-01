'use client'

import { Check, Copy, WarningCircle } from '@phosphor-icons/react/ssr'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'

import { SNAPPY } from './motion'

type Status = 'idle' | 'copied' | 'error'

const LABEL: Record<Status, string> = {
  idle: 'Copy address',
  copied: 'Copied',
  error: 'Copy blocked — select it instead',
}

/** Copies the address with a visible confirm, and says so when the browser refuses. */
export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const id = setTimeout(() => setStatus('idle'), 2400)
    return () => clearTimeout(id)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
  }

  const Icon = status === 'copied' ? Check : status === 'error' ? WarningCircle : Copy

  return (
    <motion.button
      type="button"
      onClick={copy}
      whileTap={{ scale: 0.97 }}
      transition={SNAPPY}
      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 font-mono text-xs text-white/70 transition-colors hover:border-white/30 hover:text-white"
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
