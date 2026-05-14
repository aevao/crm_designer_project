import type { ServiceType } from './types'

export const SERVICE_LABELS: Record<ServiceType, string> = {
  video: 'Видеомонтаж',
  mobiography: 'Мобилография',
  design: 'Графдизайн',
  branding: 'Брендинг',
  motion: 'Motion / 3D',
}

export const SERVICE_ORDER: ServiceType[] = [
  'video',
  'mobiography',
  'design',
  'branding',
  'motion',
]
