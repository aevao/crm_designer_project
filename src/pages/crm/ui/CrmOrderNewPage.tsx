import { Navigate } from 'react-router-dom'

import { useAuthStore } from '@/features/auth/model/auth-store'
import { CreateOrderForm } from '@/features/create-order/ui/CreateOrderForm'
import { ROUTES } from '@/shared/config/routes'

export function CrmOrderNewPage() {
  const user = useAuthStore((s) => s.user)

  if (user?.role === 'master') {
    return <Navigate to={ROUTES.appOrders} replace />
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-white">Новая заявка</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Опишите задачу и бюджет — исполнители увидят карточку в ленте.
        </p>
      </div>
      <CreateOrderForm />
    </div>
  )
}
