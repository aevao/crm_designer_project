import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { authApi } from '@/shared/api/auth-api'

import type { User } from '@/entities/user/model/types'

interface AuthState {
  user: User | null
  accessToken: string | null
  setSession: (user: User, accessToken: string) => void
  logout: () => void
  /** Проверка сессии и обновление профиля */
  restoreSession: () => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,

      setSession: (user, accessToken) => set({ user, accessToken }),

      logout: () => set({ user: null, accessToken: null }),

      restoreSession: async () => {
        const { accessToken } = get()
        if (!accessToken) {
          set({ user: null })
          return
        }
        try {
          const user = await authApi.me()
          set({ user })
        } catch {
          set({ user: null, accessToken: null })
        }
      },
    }),
    {
      name: 'crm-auth',
      partialize: (s) => ({ user: s.user, accessToken: s.accessToken }),
    },
  ),
)
