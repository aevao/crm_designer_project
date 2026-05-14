import { type LabelHTMLAttributes } from 'react'

import { cn } from '@/shared/lib/cn'

export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        'mb-2 block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]',
        className,
      )}
      {...props}
    />
  )
}
