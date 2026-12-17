import { Plus, Trash2 } from 'lucide-react'
import { useCampaignStore } from '../../store/useCampaignStore.js'
import { MIN_OPTIONS } from '../../utils/validators.js'

export default function OptionsEditor({ question }) {
  const addOption = useCampaignStore((s) => s.addOption)
  const updateOption = useCampaignStore((s) => s.updateOption)
  const removeOption = useCampaignStore((s) => s.removeOption)
  const atMin = question.options.length <= MIN_OPTIONS
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium">Options</legend>
      {question.options.map((o, i) => (
        <div key={o.id} className="flex items-center gap-2">
          <input
            aria-label={`Option ${i + 1}`}
            value={o.text}
            onChange={(e) => updateOption(question.id, o.id, e.target.value)}
            className="w-full rounded-lg border border-line px-3 py-2 text-sm"
          />
          <button
            type="button"
            aria-label={`Delete option ${i + 1}`}
            title={atMin ? 'A question needs at least 2 options' : 'Delete option'}
            disabled={atMin}
            onClick={() => removeOption(question.id, o.id)}
            className="rounded-md p-2 text-ink-soft hover:bg-canvas hover:text-red-600 disabled:opacity-30"
          >
            <Trash2 size={15} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => addOption(question.id)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:underline"
      >
        <Plus size={14} />
        Add option
      </button>
    </fieldset>
  )
}
