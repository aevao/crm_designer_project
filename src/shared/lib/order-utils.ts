import type { OrderStatus } from '@/entities/order/model/types'

export function orderStatusLabel(status: OrderStatus): string {
  switch (status) {
    case 'open':
      return 'Открыта'
    case 'in_progress':
      return 'В работе'
    case 'completed':
      return 'Выполнена'
    default:
      return status
  }
}

export function orderStatusTone(
  status: OrderStatus,
): 'neutral' | 'success' | 'warning' | 'accent' {
  switch (status) {
    case 'open':
      return 'warning'
    case 'in_progress':
      return 'accent'
    case 'completed':
      return 'success'
    default:
      return 'neutral'
  }
}
