import { apiFetch } from '@/shared/api/http'

import type { User } from '@/entities/user/model/types'

export interface AuthResponse {
  user: User
  accessToken: string
  tokenType: string
}

export interface RegisterPayload {
  email: string
  password: string
  name: string
  role: 'client' | 'master'
  avatarUrl?: string
}

export const authApi = {
  login(email: string, password: string) {
    return apiFetch<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  },

  register(payload: RegisterPayload) {
    return apiFetch<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },

  me() {
    return apiFetch<User>('/auth/me')
  },
}
