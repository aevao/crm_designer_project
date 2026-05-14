import { type HTMLAttributes } from 'react'

import { cn } from '@/shared/lib/cn'

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'surface-card group/card p-6 transition-all duration-300 ease-out hover:border-[color-mix(in_oklab,var(--text)_14%,transparent)] motion-safe:hover:-translate-y-px',
        className,
      )}
      {...props}
    />
  )
}
