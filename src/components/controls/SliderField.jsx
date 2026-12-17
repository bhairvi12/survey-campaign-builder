import { useId } from 'react'

/** Range + number input. @param {{label: string, value: number, onChange: (n: number) => void, min?: number, max?: number, step?: number, unit?: string}} props */
export default function SliderField({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
}) {
  const id = useId()
  const set = (v) => {
    const n = Number(v)
    if (Number.isFinite(n)) onChange(Math.min(max, Math.max(min, n)))
  }
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="text-sm text-ink-soft">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => set(e.target.value)}
          className="w-28 accent-brand-600"
        />
        <input
          aria-label={`${label} value`}
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => set(e.target.value)}
          className="w-16 rounded-lg border border-line px-2 py-1.5 text-xs"
        />
        {unit && <span className="w-5 text-xs text-ink-soft">{unit}</span>}
      </div>
    </div>
  )
}
