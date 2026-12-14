import { setProgress } from '../api.ts'
import type { MeResponse, PathStep } from '../types.ts'

interface Props {
  me: MeResponse
  onChange: (path: PathStep[]) => void
  onOpenDoc: (slug: string) => void
}

export default function LearningPath({ me, onChange, onOpenDoc }: Props) {
  const { path, user } = me
  const done = path.filter((s) => s.done).length
  const pct = path.length ? Math.round((done / path.length) * 100) : 0

  // Gom các bước theo tuần
  const weeks = new Map<number, PathStep[]>()
  for (const s of path) weeks.set(s.week, [...(weeks.get(s.week) ?? []), s])

  async function toggle(step: PathStep) {
    // Cập nhật UI trước cho mượt, lỗi thì hoàn lại
    const next = path.map((s) => (s.id === step.id ? { ...s, done: !s.done } : s))
    onChange(next)
    try {
      await setProgress(step.id, !step.done)
    } catch {
      onChange(path)
    }
  }

  const daysLeft = user.exam_date
    ? Math.ceil((new Date(user.exam_date).getTime() - Date.now()) / 86_400_000)
    : null

  return (
    <>
      <div className="card">
        <div className="row">
          <b>Tiến độ: {done}/{path.length} bước</b>
          <span className="mut">
            {daysLeft !== null && (daysLeft >= 0 ? `Còn ${daysLeft} ngày tới ngày thi` : 'Đã qua ngày thi dự kiến')}
          </span>
        </div>
        <div className="progress"><div style={{ width: `${pct}%` }} /></div>
        <div className="mut">
          Quiz: đúng {me.stats.correct}/{me.stats.attempts} câu
          {me.stats.attempts > 0 && ` (${Math.round((me.stats.correct / me.stats.attempts) * 100)}%)`}
        </div>
      </div>

      {[...weeks.entries()].map(([week, steps]) => (
        <section key={week}>
          <h3>Tuần {week}</h3>
          {steps.map((s) => (
            <div key={s.id} className={`step ${s.done ? 'done' : ''}`}>
              <input type="checkbox" checked={s.done} onChange={() => toggle(s)} aria-label="Đã học xong" />
              <div className="grow">
                <button className="link" onClick={() => onOpenDoc(s.document_slug)}>{s.title}</button>
                <div className="mut">
                  {s.document_title}
                  {s.est_hours ? ` · ~${s.est_hours}h` : ''}
                </div>
              </div>
            </div>
          ))}
        </section>
      ))}
    </>
  )
}
