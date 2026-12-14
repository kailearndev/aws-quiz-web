// Kiểu dữ liệu khớp với struct JSON bên Go (pkg/quiz/handlers.go)

export interface Option {
  label: string
  content: string
}

export interface Question {
  id: number
  source: 'practice_exam' | 'scenario'
  number: number
  domain: string | null
  title: string | null
  question: string
  options: Option[]
}

export interface OptionResult {
  label: string
  is_correct: boolean
  explanation: string | null
}

export interface CheckResult {
  correct: boolean
  correct_answers: string[]
  keywords: string | null
  options: OptionResult[]
}

export interface SearchHit {
  document: string
  heading: string
  snippet: string
}

export interface User {
  id: number
  email: string
  name: string
  status: 'pending' | 'approved' | 'rejected'
  goal: string | null
  exam_date: string | null
}

export interface PathStep {
  id: number
  week: number
  title: string
  document_slug: string
  document_title: string
  est_hours: number | null
  done: boolean
}

export interface MeResponse {
  user: User
  stats: { attempts: number; correct: number }
  path: PathStep[]
}

export interface RegisterInput {
  email: string
  name: string
  password: string
  goal: string
  exam_date: string
}

export interface DocResponse {
  title: string
  content: string
}
