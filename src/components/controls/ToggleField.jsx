import { useId } from 'react'

/** @param {{label: string, checked: boolean, onChange: (v: boolean) => void, hint?: string}} props */
export default function ToggleField({ label, checked, onChange, hint }) {
  const id = useId()
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <span id={id} className="text-sm font-medium text-ink">
          {label}
        </span>
        {hint && <p className="text-xs text-ink-soft">{hint}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={id}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-brand-600' : 'bg-slate-300'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`}
        />
      </button>
    </div>
  )
}
