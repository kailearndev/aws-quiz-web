import { useState } from 'react'
import { checkAnswer, getRandom } from '../api.ts'
import type { CheckResult, Question } from '../types.ts'

interface QuizProps {
  onAnswered: (correct: boolean) => void
  onReset: () => void
}

export default function Quiz({ onAnswered, onReset }: QuizProps) {
  const [domain, setDomain] = useState('')
  const [questions, setQuestions] = useState<Question[]>([])
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<string | null>(null) // đáp án user chọn
  const [result, setResult] = useState<CheckResult | null>(null) // kết quả từ /api/check
  const [error, setError] = useState('')

  async function start() {
    try {
      setError('')
      setQuestions(await getRandom(10, domain))
      setIdx(0)
      setPicked(null)
      setResult(null)
      onReset()
    } catch (e) {
      setError((e as Error).message)
    }
  }

  async function choose(q: Question, label: string) {
    if (result) return
    setPicked(label)
    try {
      const r = await checkAnswer(q.id, label)
      setResult(r)
      onAnswered(r.correct)
    } catch (e) {
      setError((e as Error).message)
    }
  }

  function next() {
    setIdx(idx + 1)
    setPicked(null)
    setResult(null)
  }

  const q: Question | undefined = questions[idx]

  return (
    <>
      <div className="bar">
        <select value={domain} onChange={(e) => setDomain(e.target.value)}>
          <option value="">Tất cả domain</option>
          {[1, 2, 3, 4].map((d) => (
            <option key={d}>DOMAIN {d}</option>
          ))}
        </select>
        <button className="primary" onClick={start}>
          Bốc 10 câu
        </button>
      </div>

      <div className="card">
        {error && <span className="mut">Lỗi: {error}</span>}
        {!error && questions.length === 0 && (
          <span className="mut">Bấm “Bốc 10 câu” để bắt đầu.</span>
        )}
        {!error && questions.length > 0 && !q && <b>Xong lượt này! Bấm bốc tiếp để làm thêm.</b>}
        {!error && q && (
          <>
            <div className="mut">
              Câu {idx + 1}/{questions.length} · {q.domain}
            </div>
            <p>{q.question}</p>
            {q.options.map((o) => {
              const info = result?.options.find((x) => x.label === o.label)
              const cls = info?.is_correct ? 'ok' : info && o.label === picked ? 'bad' : ''
              return (
                <button
                  key={o.label}
                  className={`opt ${cls}`}
                  disabled={!!result}
                  onClick={() => choose(q, o.label)}
                >
                  <b>{o.label}.</b> {o.content}
                  {info?.explanation && <div className="why">{info.explanation}</div>}
                </button>
              )
            })}
            {result && (
              <div className="res">
                {result.correct ? '✅ Đúng' : `❌ Sai, đáp án: ${result.correct_answers.join(', ')}`}
                {result.keywords && <div className="why">Keywords: {result.keywords}</div>}
                <button className="primary" style={{ marginTop: 12 }} onClick={next}>
                  Câu tiếp
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </>
  )
}

