import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { SERVICE_LABELS } from '@/entities/order/model/constants'
import { useAuthStore } from '@/features/auth/model/auth-store'
import { useCrmStore } from '@/features/crm-data/model/crm-store'
import { ROUTES } from '@/shared/config/routes'
import { orderStatusLabel, orderStatusTone } from '@/shared/lib/order-utils'
import { cn } from '@/shared/lib/cn'
import { Badge } from '@/shared/ui/Badge'
import { Button } from '@/shared/ui/Button'
import { Card } from '@/shared/ui/Card'
import { EmptyState } from '@/shared/ui/EmptyState'
import { Spinner } from '@/shared/ui/Spinner'
import { linkButtonClass } from '@/shared/ui/link-styles'

type MasterTab = 'all' | 'mine'

export function CrmOrdersPage() {
  const user = useAuthStore((s) => s.user)
  const orders = useCrmStore((s) => s.orders)
  const ordersLoading = useCrmStore((s) => s.ordersLoading)
  const [tab, setTab] = useState<MasterTab>('all')

  const list = useMemo(() => {
    if (!user) return []
    if (user.role === 'client') return orders.filter((o) => o.clientId === user.id)
    if (user.role === 'master') {
      if (tab === 'mine') return orders.filter((o) => o.assignedMasterId === user.id)
      return orders
    }
    return []
  }, [user, orders, tab])

  const sorted = useMemo(
    () => [...list].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
    [list],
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
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-[var(--text)]">Заявки</h1>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            {user.role === 'client' ? 'Ваши проекты' : 'Все входящие запросы и ваши проекты'}
          </p>
        </div>
        {user.role === 'client' ? (
          <Link to={ROUTES.appOrderNew} className={linkButtonClass('primary')}>
            Новая заявка
          </Link>
        ) : (
          <div className="flex gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] p-0.5">
            <button
              type="button"
              onClick={() => setTab('all')}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-medium transition-colors',
                tab === 'all'
                  ? 'bg-[var(--surface)] text-[var(--text)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]',
              )}
            >
              Все
            </button>
            <button
              type="button"
              onClick={() => setTab('mine')}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-medium transition-colors',
                tab === 'mine'
                  ? 'bg-[var(--surface)] text-[var(--text)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]',
              )}
            >
              Мои
            </button>
          </div>
        )}
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          title="Список пуст"
          description={
            user.role === 'client'
              ? 'Создайте заявку — мастера увидят её в общей ленте.'
              : tab === 'mine'
                ? 'У вас пока нет заявок в работе.'
                : 'Пока нет входящих заявок.'
          }
          action={
            user.role === 'client' ? (
              <Link to={ROUTES.appOrderNew} className={linkButtonClass('primary')}>
                Создать заявку
              </Link>
            ) : (
              <Button variant="ghost" type="button" onClick={() => setTab('all')}>
                Показать все
              </Button>
            )
          }
        />
      ) : (
        <ul className="space-y-3">
          {sorted.map((o) => (
            <li key={o.id}>
              <Link to={ROUTES.appOrder(o.id)}>
                <Card className="!p-4 transition-colors hover:border-[color-mix(in_oklab,var(--text)_20%,transparent)]">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-medium text-[var(--text)]">{o.title}</div>
                      <div className="mt-1 text-xs text-[var(--text-muted)]">
                        {SERVICE_LABELS[o.serviceType]} · {o.budget.toLocaleString('ru-RU')} ₽
                      </div>
                    </div>
                    <Badge tone={orderStatusTone(o.status)}>{orderStatusLabel(o.status)}</Badge>
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
