import { useState } from 'react'
import { Link2, Link2Off } from 'lucide-react'
import { SPACING_KEYS } from '../../utils/styleHelpers.js'

const SHORT = {
  top: 'Top',
  right: 'Right',
  bottom: 'Bottom',
  left: 'Left',
  topLeft: 'TL',
  topRight: 'TR',
  bottomRight: 'BR',
  bottomLeft: 'BL',
}

/**
 * Four-sided number input with a link-all toggle. Works for margins and corner radius.
 * @param {{label: string, value: Record<string, number>, onChange: (v: object) => void, keys?: string[], max?: number}} props
 */
export default function BoxSpacingInput({
  label,
  value,
  onChange,
  keys = SPACING_KEYS,
  max = 200,
}) {
  const [linked, setLinked] = useState(() =>
    keys.every((k) => value[k] === value[keys[0]]),
  )
  const set = (key, raw) => {
    const n = Math.min(max, Math.max(0, Number(raw) || 0))
    onChange(
      linked ? Object.fromEntries(keys.map((k) => [k, n])) : { ...value, [key]: n },
    )
  }
  return (
    <fieldset className="space-y-2">
      <div className="flex items-center justify-between">
        <legend className="text-sm text-ink-soft">{label}</legend>
        <button
          type="button"
          aria-pressed={linked}
          aria-label={`Link all ${label} values`}
          title="Link all sides"
          onClick={() => setLinked((l) => !l)}
          className={`rounded-md p-1.5 ${linked ? 'bg-brand-50 text-brand-700' : 'text-ink-soft hover:bg-canvas'}`}
        >
          {linked ? <Link2 size={14} /> : <Link2Off size={14} />}
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {keys.map((k) => (
          <label key={k} className="space-y-0.5 text-center text-[11px] text-ink-soft">
            {SHORT[k]}
            <input
              type="number"
              min={0}
              max={max}
              value={value[k]}
              onChange={(e) => set(k, e.target.value)}
              className="w-full rounded-lg border border-line px-1 py-1.5 text-center text-xs text-ink"
            />
          </label>
        ))}
      </div>
    </fieldset>
  )
}
