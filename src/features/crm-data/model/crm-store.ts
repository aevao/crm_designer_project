import { create } from 'zustand'

import type { Message } from '@/entities/message/model/types'
import type { Order } from '@/entities/order/model/types'
import type { User } from '@/entities/user/model/types'
import { ordersApi } from '@/shared/api/orders-api'
import { usersApi } from '@/shared/api/users-api'

interface CrmState {
  orders: Order[]
  ordersLoading: boolean
  messagesByOrder: Record<string, Message[]>
  userCache: Record<string, User>
  setOrders: (orders: Order[]) => void
  refreshOrders: () => Promise<void>
  refreshOrder: (id: string) => Promise<Order>
  getUserById: (id: string) => User | undefined
  prefetchUsers: (ids: string[]) => Promise<void>
  setMessagesForOrder: (orderId: string, messages: Message[]) => void
  loadMessages: (orderId: string) => Promise<Message[]>
  reset: () => void
}

export const useCrmStore = create<CrmState>((set, get) => ({
  orders: [],
  ordersLoading: false,
  messagesByOrder: {},
  userCache: {},

  setOrders: (orders) => set({ orders }),

  refreshOrders: async () => {
    set({ ordersLoading: true })
    try {
      const orders = await ordersApi.list()
      set({ orders })
    } finally {
      set({ ordersLoading: false })
    }
  },

  refreshOrder: async (id) => {
    const o = await ordersApi.get(id)
    set((s) => {
      const has = s.orders.some((x) => x.id === id)
      const orders = has ? s.orders.map((x) => (x.id === id ? o : x)) : [o, ...s.orders]
      return { orders }
    })
    return o
  },

  getUserById: (id) => get().userCache[id],

  prefetchUsers: async (ids) => {
    const need = [...new Set(ids)].filter((id) => id && !get().userCache[id])
    await Promise.all(
      need.map(async (id) => {
        try {
          const u = await usersApi.get(id)
          set((s) => ({ userCache: { ...s.userCache, [id]: u } }))
        } catch {
          /* user missing */
        }
      }),
    )
  },

  setMessagesForOrder: (orderId, messages) =>
    set((s) => ({ messagesByOrder: { ...s.messagesByOrder, [orderId]: messages } })),

  loadMessages: async (orderId) => {
    const messages = await ordersApi.messages(orderId)
    set((s) => ({ messagesByOrder: { ...s.messagesByOrder, [orderId]: messages } }))
    return messages
  },

  reset: () =>
    set({
      orders: [],
      ordersLoading: false,
      messagesByOrder: {},
      userCache: {},
    }),
}))
