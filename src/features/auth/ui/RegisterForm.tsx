import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { useAuthStore } from '@/features/auth/model/auth-store'
import type { UserRole } from '@/entities/user/model/types'
import { ApiError } from '@/shared/api/http'
import { authApi } from '@/shared/api/auth-api'
import { ROUTES } from '@/shared/config/routes'
import { cn } from '@/shared/lib/cn'
import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'
import { Label } from '@/shared/ui/Label'

const roles: { id: UserRole; label: string; hint: string }[] = [
  { id: 'client', label: 'Клиент', hint: 'Создаю заявки на услуги' },
  { id: 'master', label: 'Исполнитель', hint: 'Беру проекты в работу' },
]

export function RegisterForm() {
  const navigate = useNavigate()
  const setSession = useAuthStore((s) => s.setSession)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<UserRole>('client')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (password.length < 4) {
      toast.error('Пароль не короче 4 символов')
      return
    }
    setLoading(true)
    try {
      const data = await authApi.register({
        email: email.trim(),
        password,
        name: name.trim(),
        role,
        avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`,
      })
      setSession(data.user, data.accessToken)
      toast.success('Аккаунт создан')
      navigate(ROUTES.app, { replace: true })
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Не удалось зарегистрироваться'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <Label htmlFor="name">Имя</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <Label htmlFor="reg-email">Email</Label>
        <Input
          id="reg-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div>
        <Label htmlFor="reg-password">Пароль</Label>
        <Input
          id="reg-password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
      <div>
        <Label>Роль</Label>
        <div className="grid gap-2 sm:grid-cols-2">
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRole(r.id)}
              className={cn(
                'rounded-2xl border px-4 py-3 text-left transition-colors',
                role === r.id
                  ? 'border-[var(--text)] bg-[var(--surface)]'
                  : 'border-[var(--border)] bg-[var(--surface-muted)] hover:border-[var(--text-muted)]',
              )}
            >
              <div className="text-sm font-medium text-[var(--text)]">{r.label}</div>
              <div className="text-xs text-[var(--text-muted)]">{r.hint}</div>
            </button>
          ))}
        </div>
      </div>
      <Button type="submit" className="w-full" loading={loading}>
        Создать аккаунт
      </Button>
      <p className="text-center text-xs text-[var(--text-muted)]">
        Уже есть аккаунт?{' '}
        <Link to={ROUTES.login} className="link-underline text-[var(--text)]">
          Войти
        </Link>
      </p>
    </form>
  )
}
