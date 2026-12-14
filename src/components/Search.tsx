import { useState, type FormEvent } from 'react'
import { search } from '../api.ts'
import type { SearchHit } from '../types.ts'

export default function Search() {
  const [term, setTerm] = useState('')
  const [hits, setHits] = useState<SearchHit[] | null>(null)
  const [error, setError] = useState('')

  async function run(e: FormEvent) {
    e.preventDefault()
    if (!term.trim()) return
    try {
      setError('')
      setHits(await search(term))
    } catch (err) {
      setError((err as Error).message)
    }
  }

  return (
    <>
      <form className="bar" onSubmit={run}>
        <input
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Tra tài liệu, vd: multi-az"
          style={{ flex: 1 }}
        />
        <button>Tìm</button>
      </form>
      {error && <span className="mut">{error}</span>}
      {hits && hits.length === 0 && <span className="mut">Không thấy kết quả.</span>}
      {hits?.map((h, i) => (
        <div className="hit" key={i}>
          <b>{h.heading}</b> <span className="mut">— {h.document}</span>
          {'\n'}
          {h.snippet}
        </div>
      ))}
    </>
  )
}
