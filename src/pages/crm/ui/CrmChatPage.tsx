import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'sonner'

import { useAuthStore } from '@/features/auth/model/auth-store'
import { useCrmStore } from '@/features/crm-data/model/crm-store'
import { ApiError } from '@/shared/api/http'
import { ordersApi } from '@/shared/api/orders-api'
import { ROUTES } from '@/shared/config/routes'
import { cn } from '@/shared/lib/cn'
import { Button } from '@/shared/ui/Button'
import { EmptyState } from '@/shared/ui/EmptyState'
import { Input } from '@/shared/ui/Input'
import { Spinner } from '@/shared/ui/Spinner'
import { linkButtonClass } from '@/shared/ui/link-styles'

export function CrmChatPage() {
  const { orderId } = useParams<{ orderId: string }>()
  const user = useAuthStore((s) => s.user)
  const orders = useCrmStore((s) => s.orders)
  const messagesByOrder = useCrmStore((s) => s.messagesByOrder)
  const loadMessages = useCrmStore((s) => s.loadMessages)
  const refreshOrder = useCrmStore((s) => s.refreshOrder)
  const getUserById = useCrmStore((s) => s.getUserById)
  const prefetchUsers = useCrmStore((s) => s.prefetchUsers)
  const [text, setText] = useState('')
  const [loadingThread, setLoadingThread] = useState(true)
  const [loadingOrder, setLoadingOrder] = useState(true)
  const bottomRef = useRef<HTMLDivElement>(null)

  const order = useMemo(() => orders.find((o) => o.id === orderId), [orders, orderId])

  const thread = useMemo(() => {
    if (!orderId) return []
    return [...(messagesByOrder[orderId] ?? [])].sort((a, b) =>
      a.createdAt.localeCompare(b.createdAt),
    )
  }, [messagesByOrder, orderId])

  useEffect(() => {
    if (!orderId) return
    let alive = true
    setLoadingOrder(true)
    ;(async () => {
      try {
        await refreshOrder(orderId)
      } finally {
        if (alive) setLoadingOrder(false)
      }
    })()
    return () => {
      alive = false
    }
  }, [orderId, refreshOrder])

  const canAccess =
    order &&
    order.assignedMasterId &&
    (order.clientId === user?.id || order.assignedMasterId === user?.id)

  useEffect(() => {
    if (!orderId || !canAccess) {
      setLoadingThread(false)
      return
    }
    let alive = true
    setLoadingThread(true)
    ;(async () => {
      try {
        const msgs = await loadMessages(orderId)
        const senders = [...new Set(msgs.map((m) => m.senderId))]
        await prefetchUsers(senders)
      } catch {
        if (alive) toast.error('Не удалось загрузить сообщения')
      } finally {
        if (alive) setLoadingThread(false)
      }
    })()
    return () => {
      alive = false
    }
  }, [orderId, canAccess, loadMessages, prefetchUsers])

  if (!user || !orderId) return null

  if (loadingOrder) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    )
  }

  if (!order) {
    return (
      <EmptyState
        title="Чат недоступен"
        description="Заявка не найдена."
        action={
          <Link to={ROUTES.appOrders} className={linkButtonClass('secondary')}>
            К заявкам
          </Link>
        }
      />
    )
  }

  if (!canAccess) {
    return (
      <EmptyState
        title="Чат ещё не открыт"
        description="Сообщения доступны клиенту и назначенному исполнителю после взятия заявки в работу."
        action={
          <Link to={ROUTES.appOrder(order.id)} className={linkButtonClass('primary')}>
            К заявке
          </Link>
        }
      />
    )
  }

  const activeOrder = order
  const activeUser = user

  async function send() {
    const trimmed = text.trim()
    if (!trimmed) return
    try {
      await ordersApi.sendMessage(activeOrder.id, trimmed)
      setText('')
      await loadMessages(activeOrder.id)
      toast.success('Сообщение отправлено')
      requestAnimationFrame(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }))
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : 'Ошибка отправки')
    }
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col" style={{ minHeight: 'calc(100vh - 8rem)' }}>
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <Link
            to={ROUTES.appOrder(activeOrder.id)}
            className="text-xs font-semibold tracking-wide text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            ← {activeOrder.title}
          </Link>
          <h1 className="font-display mt-2 text-xl font-semibold text-[var(--text)]">Чат по заявке</h1>
        </div>
      </div>

      <div className="surface-card flex flex-1 flex-col overflow-hidden">
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {loadingThread ? (
            <div className="flex justify-center py-12">
              <Spinner />
            </div>
          ) : thread.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center py-12 text-center text-sm text-[var(--text-muted)]">
              Напишите первое сообщение.
            </div>
          ) : (
            thread.map((m) => {
              const mine = m.senderId === activeUser.id
              const sender = getUserById(m.senderId)
              return (
                <div key={m.id} className={cn('flex', mine ? 'justify-end' : 'justify-start')}>
                  <div
                    className={cn(
                      'max-w-[85%] rounded-2xl px-4 py-2.5 text-sm transition-colors',
                      mine
                        ? 'bg-[var(--accent)] text-[var(--bg)]'
                        : 'border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text)]',
                    )}
                  >
                    {!mine ? (
                      <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        {sender?.name ?? 'Участник'}
                      </div>
                    ) : null}
                    <p className="whitespace-pre-wrap leading-relaxed">{m.text}</p>
                    <div
                      className={cn(
                        'mt-1 text-[10px] tabular-nums',
                        mine ? 'opacity-70' : 'text-[var(--text-muted)]',
                      )}
                    >
                      {new Date(m.createdAt).toLocaleString('ru-RU', {
                        day: 'numeric',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                </div>
              )
            })
          )}
          <div ref={bottomRef} />
        </div>
        <div className="border-t border-[var(--border)] p-3">
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              void send()
            }}
          >
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Сообщение..."
              className="flex-1"
            />
            <Button type="submit" disabled={!text.trim()}>
              Отправить
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
