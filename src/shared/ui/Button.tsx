import { type ButtonHTMLAttributes, forwardRef } from 'react'

import { cn } from '@/shared/lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  loading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', loading, disabled, children, type = 'button', ...props }, ref) => {
    const variants: Record<Variant, string> = {
      primary:
        'bg-[var(--accent)] text-[var(--on-accent)] shadow-sm hover:brightness-110 active:scale-[0.99]',
      secondary:
        'bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:bg-[var(--surface-muted)]',
      ghost: 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-muted)]/60',
      outline:
        'border border-[var(--border)] bg-transparent text-[var(--text)] hover:bg-[var(--surface-muted)]/50',
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled ?? loading}
        className={cn(
          'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-40',
          variants[variant],
          className,
        )}
        {...props}
      >
        {loading ? (
          <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
