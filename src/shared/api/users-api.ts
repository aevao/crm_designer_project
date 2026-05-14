import type { User } from '@/entities/user/model/types'

import { apiFetch } from '@/shared/api/http'

export const usersApi = {
  get(id: string) {
    return apiFetch<User>(`/users/${id}`)
  },
}
