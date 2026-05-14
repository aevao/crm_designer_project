import { useMemo } from 'react'
import { Link } from 'react-router-dom'

import { SERVICE_LABELS } from '@/entities/order/model/constants'
import { useAuthStore } from '@/features/auth/model/auth-store'
import { useCrmStore } from '@/features/crm-data/model/crm-store'
import { ROUTES } from '@/shared/config/routes'
import { orderStatusLabel, orderStatusTone } from '@/shared/lib/order-utils'
import { Badge } from '@/shared/ui/Badge'
import { Card } from '@/shared/ui/Card'
import { EmptyState } from '@/shared/ui/EmptyState'
import { Spinner } from '@/shared/ui/Spinner'
import { linkButtonClass } from '@/shared/ui/link-styles'

export function CrmDashboardPage() {
  const user = useAuthStore((s) => s.user)
  const orders = useCrmStore((s) => s.orders)
  const ordersLoading = useCrmStore((s) => s.ordersLoading)

  const filtered = useMemo(() => {
    if (!user) return []
    if (user.role === 'client') return orders.filter((o) => o.clientId === user.id)
    return orders
  }, [user, orders])

  const stats = useMemo(() => {
    const open = filtered.filter((o) => o.status === 'open').length
    const prog = filtered.filter((o) => o.status === 'in_progress').length
    const done = filtered.filter((o) => o.status === 'completed').length
    return { open, prog, done, total: filtered.length }
  }, [filtered])

  const recent = useMemo(
    () =>
      [...filtered].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 4),
    [filtered],
  )

  if (!user) return null

  if (ordersLoading && orders.length === 0) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl space-y-12">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
          Привет, {user.name.split(' ')[0]}
        </h1>
        <p className="mt-3 max-w-prose text-[var(--text-muted)]">
          {user.role === 'client'
            ? 'Ваши заявки и статусы в одном месте.'
            : 'Все входящие заявки и активные проекты.'}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Открытые', value: stats.open },
          { label: 'В работе', value: stats.prog },
          { label: 'Выполнено', value: stats.done },
        ].map((s) => (
          <Card key={s.label} className="!p-5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {s.label}
            </div>
            <div className="mt-2 font-display text-3xl font-semibold tabular-nums text-[var(--text)]">
              {s.value}
            </div>
          </Card>
        ))}
      </div>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-[var(--text)]">Недавние заявки</h2>
          {user.role === 'client' ? (
            <Link to={ROUTES.appOrderNew} className={linkButtonClass('primary')}>
              Новая заявка
            </Link>
          ) : null}
        </div>
        {recent.length === 0 ? (
          <EmptyState
            title="Пока нет заявок"
            description={
              user.role === 'client'
                ? 'Создайте первую заявку — она появится здесь и в списке.'
                : 'Когда клиенты создадут заявки, они отобразятся в разделе «Заявки».'
            }
            action={
              user.role === 'client' ? (
                <Link to={ROUTES.appOrderNew} className={linkButtonClass('primary')}>
                  Создать заявку
                </Link>
              ) : (
                <Link to={ROUTES.appOrders} className={linkButtonClass('secondary')}>
                  К списку
                </Link>
              )
            }
          />
        ) : (
          <div className="space-y-3">
            {recent.map((o) => (
              <Link key={o.id} to={ROUTES.appOrder(o.id)}>
                <Card className="!p-4 transition-colors hover:border-[color-mix(in_oklab,var(--text)_20%,transparent)]">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold text-[var(--text)]">{o.title}</div>
                      <div className="mt-1 text-xs text-[var(--text-muted)]">
                        {SERVICE_LABELS[o.serviceType]} · {o.budget.toLocaleString('ru-RU')} ₽
                      </div>
                    </div>
                    <Badge tone={orderStatusTone(o.status)}>{orderStatusLabel(o.status)}</Badge>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
