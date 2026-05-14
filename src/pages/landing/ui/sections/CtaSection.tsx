import { ArrowRight, LogIn } from 'lucide-react'
import { Link } from 'react-router-dom'

import { ROUTES } from '@/shared/config/routes'
import { cn } from '@/shared/lib/cn'

export function CtaSection() {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--text)] py-20 text-[var(--bg)] sm:py-28">
      <div className="page-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[color-mix(in_oklab,var(--bg)_50%,transparent)]">
            Следующий шаг
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3vw+0.5rem,2.75rem)] font-bold leading-[1.1] tracking-[-0.02em]">
            Соберите студию в одном месте
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-[color-mix(in_oklab,var(--bg)_68%,transparent)] sm:text-lg">
            Регистрация за пару минут. Заявки, статусы и переписка со студией — в одном месте.
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
            <Link
              to={ROUTES.register}
              className={cn(
                'group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[var(--bg)] px-8 text-sm font-semibold text-[var(--text)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:hover:scale-[1.02]',
              )}
            >
              Открыть студию
              <ArrowRight
                className="size-4 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </Link>
            <Link
              to={ROUTES.login}
              className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-[color-mix(in_oklab,var(--bg)_35%,transparent)] px-8 text-sm font-semibold text-[var(--bg)] motion-safe:transition-colors motion-safe:duration-200 motion-safe:hover:bg-[color-mix(in_oklab,var(--bg)_12%,transparent)]"
            >
              <LogIn className="size-4 opacity-80" strokeWidth={1.75} aria-hidden />
              Войти
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
