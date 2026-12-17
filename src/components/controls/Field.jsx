import { useId } from 'react'

export const inputClass =
  'w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-ink-soft/60 disabled:bg-canvas disabled:text-ink-soft'

/** Labelled text input or textarea. */
export function TextField({ label, value, onChange, multiline, error, ...rest }) {
  const id = useId()
  const Tag = multiline ? 'textarea' : 'input'
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <Tag
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        rows={multiline ? 2 : undefined}
        className={inputClass}
        {...rest}
      />
      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

/** Labelled select. options: { value, label }[] */
export function SelectField({
  label,
  value,
  onChange,
  options,
  disabled,
  inline = true,
}) {
  const id = useId()
  return (
    <div className={inline ? 'flex items-center justify-between gap-3' : 'space-y-1'}>
      <label htmlFor={id} className="text-sm text-ink-soft">
        {label}
      </label>
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} ${inline ? 'w-44' : ''}`}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}
