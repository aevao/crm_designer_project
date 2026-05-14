import type { Message } from '@/entities/message/model/types'
import type { Order } from '@/entities/order/model/types'
import type { ServiceType } from '@/entities/order/model/types'

import { apiFetch } from '@/shared/api/http'

export const ordersApi = {
  list() {
    return apiFetch<Order[]>('/orders')
  },

  get(id: string) {
    return apiFetch<Order>(`/orders/${id}`)
  },

  create(input: {
    serviceType: ServiceType
    title: string
    description: string
    budget: number
  }) {
    return apiFetch<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(input),
    })
  },

  respond(orderId: string, message: string) {
    return apiFetch<Order>(`/orders/${orderId}/respond`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    })
  },

  take(orderId: string) {
    return apiFetch<Order>(`/orders/${orderId}/take`, {
      method: 'POST',
    })
  },

  complete(orderId: string) {
    return apiFetch<Order>(`/orders/${orderId}/complete`, {
      method: 'POST',
    })
  },

  messages(orderId: string) {
    return apiFetch<Message[]>(`/orders/${orderId}/messages`)
  },

  sendMessage(orderId: string, text: string) {
    return apiFetch<Message>(`/orders/${orderId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    })
  },
}
