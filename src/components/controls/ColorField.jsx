import { useId } from 'react'

/** @param {{label: string, value: string, onChange: (hex: string) => void}} props */
export default function ColorField({ label, value, onChange }) {
  const id = useId()
  const valid = /^#[0-9a-f]{6}$/i.test(value)
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="text-sm text-ink-soft">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="color"
          value={valid ? value : '#000000'}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 w-10 cursor-pointer rounded border border-line bg-white p-0.5"
        />
        <input
          aria-label={`${label} hex value`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-24 rounded-lg border border-line px-2 py-1.5 text-xs"
        />
      </div>
    </div>
  )
}
