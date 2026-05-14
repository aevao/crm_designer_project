import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { useAuthStore } from '@/features/auth/model/auth-store'
import { ApiError } from '@/shared/api/http'
import { authApi } from '@/shared/api/auth-api'
import { ROUTES } from '@/shared/config/routes'
import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'
import { Label } from '@/shared/ui/Label'

export function LoginForm() {
  const navigate = useNavigate()
  const setSession = useAuthStore((s) => s.setSession)
  const [email, setEmail] = useState('client@studio.app')
  const [password, setPassword] = useState('demo123')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const data = await authApi.login(email, password)
      setSession(data.user, data.accessToken)
      toast.success(`С возвращением, ${data.user.name}`)
      navigate(ROUTES.app, { replace: true })
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Не удалось войти'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div>
        <Label htmlFor="password">Пароль</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
      <Button type="submit" className="w-full" loading={loading}>
        Войти
      </Button>
      <p className="text-center text-xs text-[var(--text-muted)]">
        Нет аккаунта?{' '}
        <Link to={ROUTES.register} className="link-underline text-[var(--text)]">
          Регистрация
        </Link>
      </p>
    </form>
  )
}
