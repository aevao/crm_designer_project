import { cn } from '@/shared/lib/cn'

export function linkButtonClass(variant: 'primary' | 'secondary' | 'ghost' = 'primary') {
  const variants = {
    primary:
      'bg-[var(--accent)] text-[var(--on-accent)] shadow-sm hover:brightness-110 active:scale-[0.99]',
    secondary:
      'border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--surface-muted)]',
    ghost: 'text-[var(--text-muted)] hover:text-[var(--text)]',
  }
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200',
    variants[variant],
  )
}
