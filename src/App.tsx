import { useCallback, useEffect, useState } from 'react'
import { ApiError, getMe, logout } from './api.ts'
import type { MeResponse } from './types.ts'
import AuthPage from './components/AuthPage.tsx'
import LearningPath from './components/LearningPath.tsx'
import DocView from './components/DocView.tsx'
import Quiz from './components/Quiz.tsx'
import Search from './components/Search.tsx'

type Tab = 'path' | 'quiz' | 'search'

export default function App() {
  // undefined = đang kiểm tra phiên, null = chưa đăng nhập
  const [me, setMe] = useState<MeResponse | null | undefined>(undefined)
  const [error, setError] = useState('')
  const [tab, setTab] = useState<Tab>('path')
  const [doc, setDoc] = useState<string | null>(null)
  const [score, setScore] = useState({ right: 0, done: 0 })

  const loadMe = useCallback(async () => {
    try {
      setMe(await getMe())
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) setMe(null)
      else setError((e as Error).message)
    }
  }, [])

  useEffect(() => {
    loadMe()
  }, [loadMe])

  async function doLogout() {
    await logout()
    setMe(null)
  }

  if (error) return <main><span className="errmsg">Lỗi: {error}</span></main>
  if (me === undefined) return <main><span className="mut">Đang tải...</span></main>
  if (me === null) return <AuthPage onLoggedIn={loadMe} />

  return (
    <main>
      <header className="row">
        <div>
          <h1>AWS SAA-C03</h1>
          <div className="mut">Chào {me.user.name} 👋</div>
        </div>
        <button onClick={doLogout}>Đăng xuất</button>
      </header>

      <nav className="tabs">
        {([['path', 'Lộ trình'], ['quiz', 'Quiz'], ['search', 'Tra cứu']] as const).map(([k, label]) => (
          <button key={k} className={tab === k ? 'on' : ''}
                  onClick={() => { setTab(k); setDoc(null); if (k === 'path') loadMe() }}>
            {label}
          </button>
        ))}
      </nav>

      {tab === 'path' && !doc && (
        <LearningPath me={me} onChange={(path) => setMe({ ...me, path })} onOpenDoc={setDoc} />
      )}
      {tab === 'path' && doc && <DocView slug={doc} onBack={() => setDoc(null)} />}
      {tab === 'quiz' && (
        <>
          <div className="mut">Lượt này: đúng {score.right}/{score.done}</div>
          <Quiz
            onAnswered={(ok) => setScore((s) => ({ right: s.right + (ok ? 1 : 0), done: s.done + 1 }))}
            onReset={() => setScore({ right: 0, done: 0 })}
          />
        </>
      )}
      {tab === 'search' && <Search />}
    </main>
  )
}
