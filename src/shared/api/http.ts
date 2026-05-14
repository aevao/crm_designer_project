import { useAuthStore } from '@/features/auth/model/auth-store'

import { API_BASE } from '@/shared/config/env'

export class ApiError extends Error {
  status: number
  detail?: unknown

  constructor(message: string, status: number, detail?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.detail = detail
  }
}

function parseDetail(detail: unknown): string {
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) {
    return detail
      .map((e) => (typeof e === 'object' && e && 'msg' in e ? String((e as { msg: string }).msg) : JSON.stringify(e)))
      .join('; ')
  }
  if (detail && typeof detail === 'object' && 'detail' in detail) {
    return parseDetail((detail as { detail: unknown }).detail)
  }
  return 'Request failed'
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const url = path.startsWith('http') ? path : `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`
  const headers = new Headers(init.headers)
  if (!headers.has('Content-Type') && init.body && !(init.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json')
  }
  const token = useAuthStore.getState().accessToken
  const hadAuth = Boolean(token)
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const res = await fetch(url, { ...init, headers })

  if (res.status === 204) {
    return undefined as T
  }

  const text = await res.text()
  const json = text ? (JSON.parse(text) as unknown) : null

  if (!res.ok) {
    const detail = json && typeof json === 'object' && json !== null && 'detail' in json ? (json as { detail: unknown }).detail : json
    const msg = parseDetail(detail)
    if (res.status === 401 && hadAuth) {
      useAuthStore.getState().logout()
    }
    throw new ApiError(msg, res.status, detail)
  }

  return json as T
}
