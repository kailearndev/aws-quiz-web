// Các hàm gọi backend Go. Cookie đăng nhập (HttpOnly) được trình duyệt tự gửi kèm.
import type {
  CheckResult, DocResponse, MeResponse, Question, RegisterInput, SearchHit,
} from './types.ts'

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

async function req<T>(url: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(url, opts)
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(res.status, data.error || res.statusText)
  return data as T
}

const post = <T>(url: string, body: unknown) =>
  req<T>(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

// Auth
export const register = (input: RegisterInput) => post<{ message: string }>('/api/register', input)
export const login = (email: string, password: string) => post<{ message: string }>('/api/login', { email, password })
export const logout = () => post<{ message: string }>('/api/logout', {})
export const getMe = () => req<MeResponse>('/api/me')

// Lộ trình
export const setProgress = (stepId: number, done: boolean) =>
  post<{ done: boolean }>('/api/progress', { step_id: stepId, done })
export const getDoc = (slug: string) => req<DocResponse>('/api/doc?slug=' + encodeURIComponent(slug))

// Quiz
export const getRandom = (n: number, domain: string) =>
  req<Question[]>(`/api/random?n=${n}&domain=${encodeURIComponent(domain)}`)
export const checkAnswer = (questionId: number, answer: string) =>
  post<CheckResult>('/api/check', { question_id: questionId, answer })
export const search = (q: string) => req<SearchHit[]>('/api/search?q=' + encodeURIComponent(q))
