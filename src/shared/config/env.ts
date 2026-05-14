const raw = import.meta.env.VITE_API_BASE

/** Базовый URL API без завершающего слэша. В dev по умолчанию /api/v1 (см. proxy в vite.config). */
export const API_BASE = (typeof raw === 'string' && raw.length > 0 ? raw.replace(/\/$/, '') : '/api/v1') as string
