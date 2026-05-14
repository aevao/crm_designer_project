import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'

import { SERVICE_LABELS, SERVICE_ORDER } from '@/entities/order/model/constants'
import type { ServiceType } from '@/entities/order/model/types'
import { useCrmStore } from '@/features/crm-data/model/crm-store'
import { ApiError } from '@/shared/api/http'
import { ordersApi } from '@/shared/api/orders-api'
import { ROUTES } from '@/shared/config/routes'
import { cn } from '@/shared/lib/cn'
import { Button } from '@/shared/ui/Button'
import { Input } from '@/shared/ui/Input'
import { Label } from '@/shared/ui/Label'
import { Textarea } from '@/shared/ui/Textarea'

export function CreateOrderForm() {
  const navigate = useNavigate()
  const refreshOrders = useCrmStore((s) => s.refreshOrders)
  const [serviceType, setServiceType] = useState<ServiceType>('video')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [budget, setBudget] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const amount = Number(budget.replace(/\s/g, ''))
    if (!Number.isFinite(amount) || amount <= 0) {
      toast.error('Укажите корректный бюджет')
      return
    }
    setLoading(true)
    try {
      const order = await ordersApi.create({
        serviceType,
        title: title.trim(),
        description: description.trim(),
        budget: amount,
      })
      await refreshOrders()
      toast.success('Заявка создана')
      navigate(ROUTES.appOrder(order.id))
    } catch (err) {
      const msg = err instanceof ApiError ? err.message : 'Не удалось создать заявку'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-xl space-y-6">
      <div>
        <Label>Тип услуги</Label>
        <div className="grid gap-2 sm:grid-cols-2">
          {SERVICE_ORDER.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setServiceType(s)}
              className={cn(
                'rounded-2xl border px-4 py-3 text-left text-sm transition-colors',
                serviceType === s
                  ? 'border-[var(--text)] bg-[var(--surface)]'
                  : 'border-[var(--border)] bg-[var(--surface-muted)] hover:border-[var(--text-muted)]',
              )}
            >
              {SERVICE_LABELS[s]}
            </button>
          ))}
        </div>
      </div>
      <div>
        <Label htmlFor="title">Название</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Коротко о задаче"
          required
        />
      </div>
      <div>
        <Label htmlFor="description">Описание</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Сроки, референсы, формат файлов..."
          required
        />
      </div>
      <div>
        <Label htmlFor="budget">Бюджет (₽)</Label>
        <Input
          id="budget"
          inputMode="numeric"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          placeholder="150000"
          required
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" loading={loading}>
          Отправить заявку
        </Button>
        <Button type="button" variant="ghost" onClick={() => navigate(-1)}>
          Отмена
        </Button>
      </div>
    </form>
  )
}
