import { CircleHelp, Info, LogIn, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'

import { ROUTES } from '@/shared/config/routes'

export function LandingFooter() {
  return (
    <footer className="border-t border-[var(--border)] py-10 sm:py-12">
      <div className="page-container flex flex-col items-center justify-between gap-8 sm:flex-row sm:gap-6">
        <div className="flex flex-col items-center gap-2 text-center text-sm text-[var(--text-muted)] sm:flex-row sm:text-left">
          <span className="studio-logo-mark flex size-8 items-center justify-center rounded-xl text-[10px] font-display font-bold tracking-tighter motion-safe:transition-opacity motion-safe:hover:opacity-90">
            DS
          </span>
          <span>
            © {new Date().getFullYear()} DesignStudio · креативное бюро
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-[var(--text-muted)]">
          <Link
            to={ROUTES.login}
            className="inline-flex items-center gap-2 link-underline hover:text-[var(--text)]"
          >
            <LogIn className="size-4 text-[var(--accent)]" strokeWidth={1.75} aria-hidden />
            Вход
          </Link>
          <Link
            to={ROUTES.register}
            className="inline-flex items-center gap-2 link-underline hover:text-[var(--text)]"
          >
            <UserPlus className="size-4 text-[var(--accent)]" strokeWidth={1.75} aria-hidden />
            Регистрация
          </Link>
          <a href="#about" className="inline-flex items-center gap-2 link-underline hover:text-[var(--text)]">
            <Info className="size-4 text-[var(--accent)]" strokeWidth={1.75} aria-hidden />
            О студии
          </a>
          <a href="#faq" className="inline-flex items-center gap-2 link-underline hover:text-[var(--text)]">
            <CircleHelp className="size-4 text-[var(--accent)]" strokeWidth={1.75} aria-hidden />
            FAQ
          </a>
        </div>
      </div>
    </footer>
  )
}
