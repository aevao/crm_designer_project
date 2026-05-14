import { UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'

import { RegisterForm } from '@/features/auth/ui/RegisterForm'
import { ThemeToggle } from '@/features/theme/ui/ThemeToggle'
import { ROUTES } from '@/shared/config/routes'
import { Card } from '@/shared/ui/Card'

export function RegisterPage() {
  return (
    <div className="relative min-h-screen px-4 py-10 sm:px-6 sm:py-16">
      <div className="absolute right-4 top-4 sm:right-8 sm:top-8">
        <ThemeToggle />
      </div>
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md flex-col justify-center">
        <Link
          to={ROUTES.home}
          className="mb-8 flex items-center justify-center gap-2.5 text-base font-semibold tracking-tight text-[var(--text)] sm:mb-10 sm:justify-start sm:text-lg"
        >
          <span className="studio-logo-mark flex size-9 items-center justify-center rounded-xl text-xs font-display font-bold tracking-tighter">
            DS
          </span>
          <span className="font-display tracking-tight">DesignStudio</span>
        </Link>
        <Card className="w-full">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--accent)_12%,transparent)] text-[var(--accent)] motion-safe:animate-float-slow">
              <UserPlus className="size-5" strokeWidth={1.75} aria-hidden />
            </span>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
              Регистрация
            </h1>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Укажите email и пароль — после этого можно сразу войти в личный кабинет.
          </p>
          <div className="mt-8">
            <RegisterForm />
          </div>
        </Card>
      </div>
    </div>
  )
}
