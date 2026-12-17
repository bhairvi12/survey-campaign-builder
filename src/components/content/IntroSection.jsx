import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { selectQuestionCount, useCampaignStore } from '../../store/useCampaignStore.js'
import {
  MAX_QUESTIONS,
  MIN_QUESTIONS,
  clampQuestionCount,
  questionHasData,
} from '../../utils/validators.js'

function CountInput({ count }) {
  const [draft, setDraft] = useState(String(count))
  const [error, setError] = useState('')
  const setQuestionCount = useCampaignStore((s) => s.setQuestionCount)

  const commit = (raw) => {
    const n = clampQuestionCount(raw)
    if (n === null) {
      setError(`Enter a number from ${MIN_QUESTIONS} to ${MAX_QUESTIONS}.`)
      setDraft(String(count))
      return
    }
    setError(
      Number(raw) !== n ? `Limited to ${MIN_QUESTIONS}-${MAX_QUESTIONS} questions.` : '',
    )
    if (n < count) {
      const removed = useCampaignStore.getState().content.questions.slice(n)
      if (
        removed.some(questionHasData) &&
        !window.confirm(
          `Remove ${removed.length} question(s)? Their content is kept if you add them back.`,
        )
      ) {
        setDraft(String(count))
        return
      }
    }
    setDraft(String(n))
    setQuestionCount(n)
  }
  const step = (d) => commit(count + d)
  const btn =
    'grid h-9 w-9 place-items-center rounded-lg border border-line bg-white hover:bg-canvas disabled:opacity-40'
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Fewer questions"
          disabled={count <= MIN_QUESTIONS}
          onClick={() => step(-1)}
          className={btn}
        >
          <Minus size={14} />
        </button>
        <input
          id="survey-pages"
          type="number"
          min={MIN_QUESTIONS}
          max={MAX_QUESTIONS}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => commit(draft)}
          onKeyDown={(e) => e.key === 'Enter' && commit(draft)}
          aria-invalid={Boolean(error)}
          className="h-9 w-20 rounded-lg border border-line text-center text-sm"
        />
        <button
          type="button"
          aria-label="More questions"
          disabled={count >= MAX_QUESTIONS}
          onClick={() => step(1)}
          className={btn}
        >
          <Plus size={14} />
        </button>
      </div>
      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default function IntroSection() {
  const count = useCampaignStore(selectQuestionCount)
  return (
    <section className="rounded-xl border border-line bg-white p-4">
      <h2 className="text-sm font-semibold">Introduction</h2>
      <label htmlFor="survey-pages" className="mt-3 block text-sm text-ink-soft">
        Number of survey pages (one question per page)
      </label>
      <div className="mt-2">
        <CountInput key={count} count={count} />
      </div>
    </section>
  )
}
