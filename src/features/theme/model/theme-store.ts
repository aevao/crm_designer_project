import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ThemePreference = 'light' | 'dark'

export function getSystemTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

type ThemeState = {
  preference: ThemePreference
  setPreference: (p: ThemePreference) => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      preference: 'light',
      setPreference: (preference) => set({ preference }),
    }),
    {
      name: 'crm-theme',
      version: 1,
      partialize: (s): Pick<ThemeState, 'preference'> => ({ preference: s.preference }),
      merge: (persistedState, currentState) => {
        if (!persistedState || typeof persistedState !== 'object') {
          return currentState
        }
        const p = (persistedState as { preference?: string }).preference
        let preference: ThemePreference = currentState.preference
        if (p === 'light' || p === 'dark') preference = p
        else if (p === 'system') preference = typeof window !== 'undefined' ? getSystemTheme() : 'light'
        return { ...currentState, preference }
      },
    },
  ),
)
