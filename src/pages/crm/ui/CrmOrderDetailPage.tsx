import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'sonner'

import { SERVICE_LABELS } from '@/entities/order/model/constants'
import { useAuthStore } from '@/features/auth/model/auth-store'
import { useCrmStore } from '@/features/crm-data/model/crm-store'
import { ApiError } from '@/shared/api/http'
import { ordersApi } from '@/shared/api/orders-api'
import { ROUTES } from '@/shared/config/routes'
import { orderStatusLabel, orderStatusTone } from '@/shared/lib/order-utils'
import { Badge } from '@/shared/ui/Badge'
import { Button } from '@/shared/ui/Button'
import { Card } from '@/shared/ui/Card'
import { EmptyState } from '@/shared/ui/EmptyState'
import { Spinner } from '@/shared/ui/Spinner'
import { Textarea } from '@/shared/ui/Textarea'
import { linkButtonClass } from '@/shared/ui/link-styles'

export function CrmOrderDetailPage() {
  const { id } = useParams<{ id: string }>()
  const user = useAuthStore((s) => s.user)
  const orders = useCrmStore((s) => s.orders)
  const refreshOrder = useCrmStore((s) => s.refreshOrder)
  const prefetchUsers = useCrmStore((s) => s.prefetchUsers)
  const getUserById = useCrmStore((s) => s.getUserById)
  const [responseText, setResponseText] = useState('')
  const [loading, setLoading] = useState(true)
  const [missing, setMissing] = useState(false)

  const order = useMemo(() => orders.find((o) => o.id === id), [orders, id])

  useEffect(() => {
    if (!id) return
    let alive = true
    setLoading(true)
    setMissing(false)
    ;(async () => {
      try {
        const o = await refreshOrder(id)
        const ids = [
          o.clientId,
          o.assignedMasterId,
          ...o.responses.map((r) => r.masterId),
        ].filter(Boolean) as string[]
        await prefetchUsers(ids)
      } catch {
        if (alive) setMissing(true)
      } finally {
        if (alive) setLoading(false)
      }
    })()
    return () => {
      alive = false
    }
  }, [id, refreshOrder, prefetchUsers])

  if (!user || !id) return null

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    )
  }

  if (missing || !order) {
    return (
      <EmptyState
        title="Заявка не найдена"
        description="Возможно, она была удалена или ID неверный."
        action={
          <Link to={ROUTES.appOrders} className={linkButtonClass('secondary')}>
            К списку
          </Link>
        }
      />
    )
  }

  const isClient = user.role === 'client' && order.clientId === user.id
  const isMaster = user.role === 'master'
  const canView = isClient || isMaster
  if (!canView) {
    return (
      <EmptyState
        title="Нет доступа"
        description="Эта заявка принадлежит другому клиенту."
        action={
          <Link to={ROUTES.appOrders} className={linkButtonClass('secondary')}>
            Назад
          </Link>
        }
      />
    )
  }

  const activeOrder = order
  const activeUser = user

  const assigned = activeOrder.assignedMasterId
    ? getUserById(activeOrder.assignedMasterId)
    : undefined
  const canChat =
    activeOrder.assignedMasterId &&
    (activeOrder.clientId === activeUser.id || activeOrder.assignedMasterId === activeUser.id)

  async function onRespond() {
    if (!responseText.trim()) {
      toast.error('Введите текст отклика')
      return
    }
    try {
      await ordersApi.respond(activeOrder.id, responseText.trim())
      setResponseText('')
      await refreshOrder(activeOrder.id)
      toast.success('Отклик отправлен')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Ошибка')
    }
  }

  async function onTake() {
    try {
      await ordersApi.take(activeOrder.id)
      await refreshOrder(activeOrder.id)
      toast.success('Заявка взята в работу')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Ошибка')
    }
  }

  async function onComplete() {
    try {
      await ordersApi.complete(activeOrder.id)
      await refreshOrder(activeOrder.id)
      toast.success('Проект отмечен как выполненный')
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Ошибка')
    }
  }

  const showMasterActions =
    isMaster && activeOrder.status === 'open' && !activeOrder.assignedMasterId
  const showComplete =
    isMaster &&
    activeOrder.assignedMasterId === activeUser.id &&
    activeOrder.status === 'in_progress'

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            to={ROUTES.appOrders}
            className="text-xs font-semibold tracking-wide text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            ← Все заявки
          </Link>
          <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--text)]">
            {activeOrder.title}
          </h1>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-[var(--text-muted)]">
            {activeOrder.description}
          </p>
        </div>
        <Badge tone={orderStatusTone(activeOrder.status)} className="self-start">
          {orderStatusLabel(activeOrder.status)}
        </Badge>
      </div>

      <Card className="grid gap-6 sm:grid-cols-2">
        <div>
          <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">Услуга</div>
          <div className="mt-2 text-sm text-[var(--text)]">
            {SERVICE_LABELS[activeOrder.serviceType]}
          </div>
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">Бюджет</div>
          <div className="mt-2 text-sm tabular-nums text-[var(--text)]">
            {activeOrder.budget.toLocaleString('ru-RU')} ₽
          </div>
        </div>
        <div className="sm:col-span-2">
          <div className="text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Исполнитель
          </div>
          <div className="mt-2 text-sm text-[var(--text)]">
            {assigned ? assigned.name : 'Пока не назначен'}
          </div>
        </div>
      </Card>

      {canChat ? (
        <Link to={ROUTES.appChat(activeOrder.id)} className={linkButtonClass('secondary')}>
          Открыть чат
        </Link>
      ) : (
        <p className="text-sm text-[var(--text-muted)]">
          Чат доступен после назначения исполнителя (взятие заявки в работу).
        </p>
      )}

      {isMaster && activeOrder.responses.length > 0 ? (
        <div>
          <h2 className="text-sm font-semibold text-[var(--text)]">Отклики</h2>
          <ul className="mt-3 space-y-2">
            {activeOrder.responses.map((r, i) => {
              const m = getUserById(r.masterId)
              return (
                <li
                  key={`${r.masterId}-${i}-${r.at}`}
                  className="surface-card px-4 py-3 text-sm text-[var(--text)]"
                >
                  <span className="text-[var(--text-muted)]">{m?.name ?? 'Мастер'} · </span>
                  {r.message}
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}

      {showMasterActions ? (
        <Card className="space-y-6">
          <h2 className="font-display text-xl font-semibold text-[var(--text)]">Действия исполнителя</h2>
          <div>
            <label className="mb-2 block text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Откликнуться
            </label>
            <Textarea
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              placeholder="Коротко опишите опыт и сроки"
            />
            <Button className="mt-3" variant="secondary" type="button" onClick={() => void onRespond()}>
              Отправить отклик
            </Button>
          </div>
          <div className="border-t border-[var(--border)] pt-6">
            <Button type="button" onClick={() => void onTake()}>
              Взять в работу
            </Button>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              После взятия заявка перейдёт в «В работе», откроется чат с клиентом.
            </p>
          </div>
        </Card>
      ) : null}

      {showComplete ? (
        <Card className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-semibold text-[var(--text)]">Завершить проект</div>
            <div className="text-sm text-[var(--text-muted)]">Клиент увидит статус «Выполнена».</div>
          </div>
          <Button variant="secondary" type="button" onClick={() => void onComplete()}>
            Отметить выполненным
          </Button>
        </Card>
      ) : null}
    </div>
  )
}
