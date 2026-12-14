import { useState, type FormEvent } from 'react'
import { login, register } from '../api.ts'

interface Props {
  onLoggedIn: () => void
}

export default function AuthPage({ onLoggedIn }: Props) {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [form, setForm] = useState({ email: '', name: '', password: '', goal: '', exam_date: '' })
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null)
  const [busy, setBusy] = useState(false)

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [k]: e.target.value })

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setMsg(null)
    try {
      if (mode === 'login') {
        await login(form.email, form.password)
        onLoggedIn()
      } else {
        const r = await register(form)
        setMsg({ ok: true, text: r.message })
        setMode('login')
      }
    } catch (err) {
      setMsg({ ok: false, text: (err as Error).message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="narrow">
      <h1>AWS SAA-C03 Quiz</h1>
      <div className="mut">Lộ trình 6 tuần · 65 câu thi thử · tra cứu tài liệu</div>

      <div className="tabs">
        <button className={mode === 'login' ? 'on' : ''} onClick={() => setMode('login')}>Đăng nhập</button>
        <button className={mode === 'register' ? 'on' : ''} onClick={() => setMode('register')}>Đăng ký</button>
      </div>

      <form className="card form" onSubmit={submit}>
        {mode === 'register' && (
          <label>Họ tên<input required value={form.name} onChange={set('name')} /></label>
        )}
        <label>Email<input required type="email" value={form.email} onChange={set('email')} /></label>
        <label>
          Mật khẩu
          <input required type="password" minLength={mode === 'register' ? 8 : undefined}
                 value={form.password} onChange={set('password')} />
        </label>
        {mode === 'register' && (
          <>
            <label>
              Mục tiêu (không bắt buộc)
              <textarea rows={2} value={form.goal} onChange={set('goal')}
                        placeholder="Vd: thi đậu SAA trong 2 tháng" />
            </label>
            <label>Ngày dự kiến thi<input type="date" value={form.exam_date} onChange={set('exam_date')} /></label>
            <div className="mut">Tài khoản cần admin duyệt trước khi đăng nhập được.</div>
          </>
        )}
        {msg && <div className={msg.ok ? 'okmsg' : 'errmsg'}>{msg.text}</div>}
        <button className="primary" disabled={busy}>
          {busy ? '...' : mode === 'login' ? 'Đăng nhập' : 'Đăng ký'}
        </button>
      </form>
    </main>
  )
}
