import { Moon, Sun } from 'lucide-react'

import { useThemeStore } from '@/features/theme/model/theme-store'
import { cn } from '@/shared/lib/cn'

export function ThemeToggle({ className }: { className?: string }) {
  const preference = useThemeStore((s) => s.preference)
  const setPreference = useThemeStore((s) => s.setPreference)

  return (
    <div
      className={cn(
        'inline-flex rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-0.5',
        className,
      )}
      role="group"
      aria-label="Тема оформления"
    >
      <button
        type="button"
        onClick={() => setPreference('light')}
        title="Светлая тема"
        aria-pressed={preference === 'light'}
        className={cn(
          'flex size-9 items-center justify-center rounded-lg motion-safe:transition-all motion-safe:duration-200',
          preference === 'light'
            ? 'bg-[var(--surface)] text-amber-500 shadow-sm'
            : 'text-[var(--text-muted)] hover:text-[var(--text)]',
        )}
      >
        <Sun className="size-[1.15rem]" strokeWidth={1.75} aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => setPreference('dark')}
        title="Тёмная тема"
        aria-pressed={preference === 'dark'}
        className={cn(
          'flex size-9 items-center justify-center rounded-lg motion-safe:transition-all motion-safe:duration-200',
          preference === 'dark'
            ? 'bg-[var(--surface)] text-[var(--accent)] shadow-sm'
            : 'text-[var(--text-muted)] hover:text-[var(--text)]',
        )}
      >
        <Moon className="size-[1.15rem]" strokeWidth={1.75} aria-hidden />
      </button>
    </div>
  )
}
