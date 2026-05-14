export type ServiceType = 'video' | 'mobiography' | 'design' | 'branding' | 'motion'

export type OrderStatus = 'open' | 'in_progress' | 'completed'

export interface OrderResponse {
  masterId: string
  message: string
  at: string
}

export interface Order {
  id: string
  clientId: string
  serviceType: ServiceType
  title: string
  description: string
  budget: number
  status: OrderStatus
  assignedMasterId?: string
  responses: OrderResponse[]
  createdAt: string
  updatedAt: string
}
