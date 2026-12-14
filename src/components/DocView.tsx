import { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getDoc } from '../api.ts'
import type { DocResponse } from '../types.ts'

interface Props {
  slug: string
  onBack: () => void
}

export default function DocView({ slug, onBack }: Props) {
  const [doc, setDoc] = useState<DocResponse | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    setDoc(null)
    getDoc(slug).then(setDoc).catch((e: Error) => setError(e.message))
    window.scrollTo(0, 0)
  }, [slug])

  return (
    <>
      <button onClick={onBack}>← Quay lại lộ trình</button>
      <article className="card doc">
        {error && <span className="mut">{error}</span>}
        {!doc && !error && <span className="mut">Đang tải...</span>}
        {doc && <Markdown remarkPlugins={[remarkGfm]}>{doc.content}</Markdown>}
      </article>
    </>
  )
}
