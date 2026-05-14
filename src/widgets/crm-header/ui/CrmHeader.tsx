import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { useAuthStore } from '@/features/auth/model/auth-store'
import { useCrmStore } from '@/features/crm-data/model/crm-store'
import { ThemeToggle } from '@/features/theme/ui/ThemeToggle'
import { ROUTES } from '@/shared/config/routes'
import { Button } from '@/shared/ui/Button'

export function CrmHeader() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  if (!user) return null

  function onLogout() {
    useCrmStore.getState().reset()
    logout()
    toast.success('Вы вышли из аккаунта')
    navigate(ROUTES.home)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-8">
        <Link
          to={ROUTES.app}
          className="flex items-center gap-2 text-sm font-semibold text-[var(--text)] md:hidden"
        >
          <span className="studio-logo-mark flex size-7 items-center justify-center rounded-lg text-[10px] font-display font-bold tracking-tighter">
            DS
          </span>
          <span className="font-display tracking-tight">Студия</span>
        </Link>
        <div className="ml-auto flex items-center gap-3">
          <ThemeToggle />
          <div className="hidden text-right sm:block">
            <div className="text-sm font-medium text-[var(--text)]">{user.name}</div>
            <div className="text-xs text-[var(--text-muted)]">
              {user.role === 'client' ? 'Клиент' : 'Исполнитель'}
            </div>
          </div>
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt=""
              className="size-9 rounded-full border border-[var(--border)] bg-[var(--surface-muted)]"
            />
          ) : (
            <div className="flex size-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-xs font-medium text-[var(--text)]">
              {user.name.slice(0, 1)}
            </div>
          )}
          <Button variant="outline" className="!px-3 !py-2 text-xs" onClick={onLogout}>
            Выйти
          </Button>
        </div>
      </div>
    </header>
  )
}
