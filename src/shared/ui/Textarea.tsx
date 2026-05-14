import { type TextareaHTMLAttributes, forwardRef } from 'react'

import { cn } from '@/shared/lib/cn'

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        'min-h-[120px] w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--text-muted)] focus:ring-2 focus:ring-[var(--ring)]',
        className,
      )}
      {...props}
    />
  )
})

Textarea.displayName = 'Textarea'
