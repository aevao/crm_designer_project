import { cn } from '@/shared/lib/cn'

export function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'size-8 animate-spin rounded-full border-2 border-[var(--border)] border-t-[var(--text)]',
        className,
      )}
      role="status"
      aria-label="Загрузка"
    />
  )
}
