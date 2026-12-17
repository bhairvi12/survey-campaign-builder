/** @param {{label: string, value: string, onChange: (v: string) => void, options: {value: string, label: import('react').ReactNode, title?: string}[]}} props */
export default function SegmentedControl({ label, value, onChange, options }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-ink-soft">{label}</span>
      <div
        role="radiogroup"
        aria-label={label}
        className="flex rounded-lg border border-line bg-canvas p-0.5"
      >
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={value === o.value}
            title={o.title ?? o.label}
            aria-label={o.title}
            onClick={() => onChange(o.value)}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${value === o.value ? 'bg-white text-brand-700 shadow-sm' : 'text-ink-soft hover:text-ink'}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  )
}
