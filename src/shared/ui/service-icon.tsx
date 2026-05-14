import type { LucideIcon } from 'lucide-react'
import { Clapperboard, Palette, PenTool, Smartphone, Sparkles } from 'lucide-react'

import type { ServiceType } from '@/entities/order/model/types'

const SERVICE_ICONS: Record<ServiceType, LucideIcon> = {
  video: Clapperboard,
  mobiography: Smartphone,
  design: Palette,
  branding: PenTool,
  motion: Sparkles,
}

export function ServiceIcon({
  type,
  className,
}: {
  type: ServiceType
  className?: string
}) {
  const Icon = SERVICE_ICONS[type]
  return <Icon className={className} strokeWidth={1.75} aria-hidden />
}
