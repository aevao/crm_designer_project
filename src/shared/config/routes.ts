export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  app: '/app',
  appOrders: '/app/orders',
  appOrderNew: '/app/orders/new',
  appOrder: (id: string) => `/app/orders/${id}`,
  appChat: (orderId: string) => `/app/chat/${orderId}`,
} as const
