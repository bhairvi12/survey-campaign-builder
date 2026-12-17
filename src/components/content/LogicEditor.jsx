import { Plus, Trash2 } from 'lucide-react'
import { LOGIC_THANK_YOU } from '../../constants/defaultState.js'
import { useCampaignStore } from '../../store/useCampaignStore.js'
import { SelectField } from '../controls/Field.jsx'

/** Conditional redirects: "if option X is selected, go to ...". Forward-only targets. */
export default function LogicEditor({ question, index }) {
  const later = useCampaignStore((s) => s.content.questions).slice(index + 1)
  const all = useCampaignStore((s) => s.content.questions)
  const add = useCampaignStore((s) => s.addLogicRule)
  const update = useCampaignStore((s) => s.updateLogicRule)
  const remove = useCampaignStore((s) => s.removeLogicRule)
  const targets = [
    ...later.map((q) => ({ value: q.id, label: `Question ${all.indexOf(q) + 1}` })),
    { value: LOGIC_THANK_YOU, label: 'Thank You page' },
  ]
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium">Logic</legend>
      {question.logic.length === 0 && (
        <p className="text-xs text-ink-soft">
          No conditions. Answers continue to the next question.
        </p>
      )}
      {question.logic.map((r) => (
        <div key={r.id} className="space-y-2 rounded-lg bg-canvas p-3">
          <SelectField
            label="If selected"
            value={r.optionId}
            onChange={(optionId) => update(question.id, r.id, { optionId })}
            options={question.options
              .filter(
                (o) =>
                  o.id === r.optionId || !question.logic.some((x) => x.optionId === o.id),
              )
              .map((o) => ({ value: o.id, label: o.text || '(empty)' }))}
          />
          <SelectField
            label="Go to"
            value={r.targetId}
            onChange={(targetId) => update(question.id, r.id, { targetId })}
            options={targets}
          />
          <button
            type="button"
            onClick={() => remove(question.id, r.id)}
            className="inline-flex items-center gap-1 text-xs text-ink-soft hover:text-red-600"
          >
            <Trash2 size={12} />
            Remove condition
          </button>
        </div>
      ))}
      <button
        type="button"
        disabled={question.logic.length >= question.options.length}
        onClick={() => add(question.id)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline disabled:opacity-40"
      >
        <Plus size={14} />
        Add condition
      </button>
    </fieldset>
  )
}
