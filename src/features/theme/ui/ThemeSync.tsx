import { useEffect } from 'react'

import { useThemeStore } from '@/features/theme/model/theme-store'

export function ThemeSync() {
  const preference = useThemeStore((s) => s.preference)

  useEffect(() => {
    document.documentElement.dataset.theme = preference
  }, [preference])

  return null
}
