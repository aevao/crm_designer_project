import { useEffect, useState } from 'react'
import { Info, LayoutDashboard, Layers, LayoutList, Menu, Sparkles, Star, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

import { useAuthStore } from '@/features/auth/model/auth-store'
import { ThemeToggle } from '@/features/theme/ui/ThemeToggle'
import { ROUTES } from '@/shared/config/routes'
import { linkButtonClass } from '@/shared/ui/link-styles'
import { cn } from '@/shared/lib/cn'

const links = [
  { href: '#about', label: 'О студии', Icon: Info },
  { href: '#services', label: 'Направления', Icon: Layers },
  { href: '#benefits', label: 'Подход', Icon: Sparkles },
  { href: '#how', label: 'Процесс', Icon: LayoutList },
  { href: '#reviews', label: 'Отзывы', Icon: Star },
  // { href: '#faq', label: 'FAQ', Icon: CircleHelp },
] as const

export function Navbar({ className }: { className?: string }) {
  const loggedIn = useAuthStore((s) => !!(s.user && s.accessToken))
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md',
        className,
      )}
    >
      <div className="page-container flex h-14 items-center justify-between gap-3 sm:h-16">
        <Link
          to={ROUTES.home}
          className="group/logo flex min-w-0 shrink-0 items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--text)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-[1.02] sm:text-lg"
        >
          <span className="studio-logo-mark flex size-9 shrink-0 items-center justify-center rounded-xl text-[10px] font-display font-bold tracking-tighter motion-safe:transition-opacity motion-safe:duration-200 group-hover/logo:opacity-90 sm:size-10 sm:text-xs">
            DS
          </span>
          <span className="font-display truncate tracking-tight">DesignStudio</span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => {
            const NavIcon = l.Icon
            return (
              <a
                key={l.href}
                href={l.href}
                className="group/nav flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-muted)] motion-safe:transition-colors motion-safe:duration-200 hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
              >
                <NavIcon
                  className="size-4 opacity-60 motion-safe:transition-transform motion-safe:duration-200 group-hover/nav:scale-110 group-hover/nav:opacity-100"
                  strokeWidth={1.75}
                  aria-hidden
                />
                {l.label}
              </a>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle className="hidden sm:inline-flex" />
          {loggedIn ? (
            <Link
              to={ROUTES.app}
              className={cn(linkButtonClass('secondary'), 'gap-2 px-3 py-2 text-xs sm:px-4 sm:text-sm')}
            >
              <LayoutDashboard className="size-4 opacity-80" strokeWidth={1.75} aria-hidden />
              Кабинет
            </Link>
          ) : (
            <>
              <Link
                to={ROUTES.login}
                className={cn(linkButtonClass('ghost'), 'hidden px-3 py-2 sm:inline-flex sm:px-4')}
              >
                Вход
              </Link>
              <Link
                to={ROUTES.register}
                className={cn(linkButtonClass('primary'), 'px-3 py-2 text-xs sm:px-4 sm:text-sm')}
              >
                В студию
              </Link>
            </>
          )}

          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] motion-safe:transition-transform motion-safe:active:scale-95 lg:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-[var(--border)] bg-[var(--bg)]/98 backdrop-blur-lg lg:hidden">
          <nav className="page-container flex flex-col gap-1 py-4">
            {links.map((l) => {
              const NavIcon = l.Icon
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium text-[var(--text)] motion-safe:transition-colors hover:bg-[var(--surface-muted)]"
                >
                  <NavIcon className="size-5 text-[var(--accent)]" strokeWidth={1.75} aria-hidden />
                  {l.label}
                </a>
              )
            })}
            <div className="mt-3 border-t border-[var(--border)] pt-4">
              <ThemeToggle className="w-full justify-center sm:hidden" />
            </div>
            {!loggedIn ? (
              <Link
                to={ROUTES.login}
                className={cn(linkButtonClass('secondary'), 'mt-2 w-full gap-2 sm:hidden')}
              >
                Вход
              </Link>
            ) : null}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
