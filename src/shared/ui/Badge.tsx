import type { ReactNode } from 'react'

import { cn } from '@/shared/lib/cn'

type Tone = 'neutral' | 'success' | 'warning' | 'accent'

const tones: Record<Tone, string> = {
  neutral: 'bg-[var(--surface-muted)] text-[var(--text-muted)] border-[var(--border)]',
  success: 'bg-[var(--surface-muted)] text-[var(--text)] border-[var(--border)]',
  warning: 'bg-[var(--surface-muted)] text-[var(--text)] border-[var(--border)]',
  accent: 'bg-[var(--surface-muted)] text-[var(--text)] border-[var(--border)]',
}

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode
  tone?: Tone
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
