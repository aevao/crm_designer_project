import { ClipboardList, Home, PlusCircle } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import { useAuthStore } from '@/features/auth/model/auth-store'
import { ROUTES } from '@/shared/config/routes'
import { cn } from '@/shared/lib/cn'

export function MobileCrmNav() {
  const user = useAuthStore((s) => s.user)
  if (!user) return null

  const links =
    user.role === 'client'
      ? [
          { to: ROUTES.app, label: 'Обзор', end: true, Icon: Home },
          { to: ROUTES.appOrders, label: 'Заявки', end: false, Icon: ClipboardList },
          { to: ROUTES.appOrderNew, label: 'Новая', end: false, Icon: PlusCircle },
        ]
      : [
          { to: ROUTES.app, label: 'Обзор', end: true, Icon: Home },
          { to: ROUTES.appOrders, label: 'Заявки', end: false, Icon: ClipboardList },
        ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--border)] bg-[var(--bg)]/95 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1 backdrop-blur-md md:hidden">
      <div className="flex items-stretch justify-around px-1 py-1 sm:px-2">
        {links.map((l) => {
          const ItemIcon = l.Icon
          return (
            <NavLink
              key={l.to + String(l.end)}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                cn(
                  'group/mnav flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold tracking-wide motion-safe:transition-all motion-safe:duration-200',
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <ItemIcon
                    className={cn(
                      'size-5 motion-safe:transition-transform motion-safe:duration-200',
                      isActive ? 'scale-110' : 'group-hover/mnav:scale-105',
                    )}
                    strokeWidth={isActive ? 2.25 : 1.75}
                    aria-hidden
                  />
                  {l.label}
                </>
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
