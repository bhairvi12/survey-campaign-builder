import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { LOGIC_THANK_YOU } from '../../constants/defaultState.js'
import { useCampaignStore } from '../../store/useCampaignStore.js'
import { isHttpUrl } from '../../utils/validators.js'
import SegmentedControl from '../controls/SegmentedControl.jsx'
import { SelectField } from '../controls/Field.jsx'
import MockAppScreen from './MockAppScreen.jsx'
import PhoneFrame from './PhoneFrame.jsx'
import QuestionView from './QuestionView.jsx'
import SurveyModal from './SurveyModal.jsx'
import ThankYouView from './ThankYouView.jsx'

const DEVICES = [
  { value: '300', label: 'S' },
  { value: '340', label: 'M' },
  { value: '390', label: 'L' },
]

/** Interactive preview: reads the store, so every edit shows instantly. */
export default function PreviewPanel() {
  const questions = useCampaignStore((s) => s.content.questions)
  const thankYou = useCampaignStore((s) => s.content.thankYou)
  const multi = useCampaignStore((s) => s.styles.optionList.layout === 'checkbox')
  const [step, setStep] = useState(0)
  const [open, setOpen] = useState(false)
  const [runKey, setRunKey] = useState(0)
  const [answers, setAnswers] = useState({})
  const [comments, setComments] = useState({})
  const [device, setDevice] = useState('340')

  useEffect(() => {
    const delay = useCampaignStore.getState().styles.appearance.delay
    const timer = setTimeout(() => setOpen(true), delay * 1000)
    return () => clearTimeout(timer)
  }, [runKey])

  const replay = () => {
    setOpen(false)
    setStep(0)
    setAnswers({})
    setComments({})
    setRunKey((k) => k + 1)
  }
  const onThanks = thankYou.enabled && step === 'thanks'
  const index = onThanks ? -1 : Math.min(Number(step), questions.length - 1)
  const question = questions[index]

  const select = (id) =>
    setAnswers((a) => {
      const cur = a[question.id] ?? []
      return {
        ...a,
        [question.id]: multi
          ? cur.includes(id)
            ? cur.filter((x) => x !== id)
            : [...cur, id]
          : [id],
      }
    })
  const submit = () => {
    const chosen = answers[question.id] ?? []
    const rule = question.logic.find((r) => chosen.includes(r.optionId))
    let next = index + 1
    if (rule?.targetId === LOGIC_THANK_YOU) next = questions.length
    else if (rule) {
      const i = questions.findIndex((q) => q.id === rule.targetId)
      if (i > index) next = i
    }
    if (next < questions.length) setStep(next)
    else if (thankYou.enabled) setStep('thanks')
    else setOpen(false)
  }
  const cta = () => {
    const { type, url } = thankYou.redirect
    if (type === 'restart') replay()
    else if (type === 'url' && isHttpUrl(url)) {
      window.open(url, '_blank', 'noopener,noreferrer')
      setOpen(false)
    } else setOpen(false)
  }
  const jump = (v) => {
    setStep(v === 'thanks' ? 'thanks' : Number(v))
    setOpen(true)
  }
  const jumpOptions = [
    ...questions.map((q, i) => ({ value: String(i), label: `Question ${i + 1}` })),
    ...(thankYou.enabled ? [{ value: 'thanks', label: 'Thank You page' }] : []),
  ]
  const width = Number(device)

  return (
    <div className="flex h-full min-h-[640px] flex-col lg:min-h-0">
      <div className="space-y-2 border-b border-line bg-white/70 px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={replay}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-700"
          >
            <RotateCcw size={14} aria-hidden="true" />
            Replay
          </button>
          <SegmentedControl
            label="Device"
            value={device}
            onChange={setDevice}
            options={DEVICES}
          />
        </div>
        <SelectField
          label="Jump to"
          value={onThanks ? 'thanks' : String(index)}
          onChange={jump}
          options={jumpOptions}
        />
      </div>
      <div className="flex flex-1 items-center justify-center overflow-auto p-6">
        <PhoneFrame width={width} aspect={2}>
          <MockAppScreen />
          <SurveyModal open={open} onClose={() => setOpen(false)}>
            {onThanks ? (
              <ThankYouView onCta={cta} />
            ) : (
              <QuestionView
                question={question}
                chosen={answers[question.id] ?? []}
                comment={comments[question.id] ?? ''}
                onSelect={select}
                onComment={(v) => setComments((c) => ({ ...c, [question.id]: v }))}
                onSubmit={submit}
              />
            )}
          </SurveyModal>
        </PhoneFrame>
      </div>
    </div>
  )
}
