export type UserRole = 'client' | 'master'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatarUrl?: string
}
