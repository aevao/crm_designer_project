import { NavLink } from 'react-router-dom'

import { useAuthStore } from '@/features/auth/model/auth-store'
import { ROUTES } from '@/shared/config/routes'
import { cn } from '@/shared/lib/cn'

const items = (role: 'client' | 'master') => {
  const base = [
    { to: ROUTES.app, label: 'Обзор', end: true },
    { to: ROUTES.appOrders, label: 'Заявки', end: false },
  ]
  if (role === 'client') {
    return [...base, { to: ROUTES.appOrderNew, label: 'Новая заявка', end: false }]
  }
  return base
}

function Icon({ name }: { name: 'home' | 'orders' | 'plus' }) {
  const common = 'size-5 shrink-0 stroke-current'
  if (name === 'home')
    return (
      <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
        />
      </svg>
    )
  if (name === 'orders')
    return (
      <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.495 3.41 8.47 3.11 7.5 3.11H4.5c-.621 0-1.125.504-1.125 1.125v12.75c0 .621.504 1.125 1.125 1.125h3.75c.621 0 1.125-.504 1.125-1.125V9.75"
        />
      </svg>
    )
  return (
    <svg className={common} fill="none" viewBox="0 0 24 24" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  )
}

export function CrmSidebar() {
  const user = useAuthStore((s) => s.user)
  if (!user) return null

  const nav = items(user.role)

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-[var(--border)] bg-[var(--bg)] py-8 md:flex">
      <div className="mb-8 px-5">
        <div className="font-display text-xs font-semibold tracking-wide text-[var(--text-muted)]">
          Ваша студия
        </div>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 px-3">
        {nav.map((item, i) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-[var(--surface-muted)] text-[var(--text)]'
                  : 'text-[var(--text-muted)] hover:bg-[var(--surface-muted)]/70 hover:text-[var(--text)]',
              )
            }
          >
            <Icon name={i === 0 ? 'home' : i === 1 ? 'orders' : 'plus'} />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
