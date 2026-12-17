import { useId, useState } from 'react'
import { Trash2, Upload } from 'lucide-react'
import { readMediaFile } from '../../utils/media.js'

/**
 * Validated file picker. Reads the file into a MediaAsset and reports it via onChange.
 * @param {{label: string, accept: string, asset: object|null, onChange: (a: object|null) => void, lottie?: boolean, hint?: string}} props
 */
export default function FileUpload({
  label,
  accept,
  asset,
  onChange,
  lottie = false,
  hint,
}) {
  const id = useId()
  const [error, setError] = useState('')
  const pick = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      onChange(await readMediaFile(file, { lottie }))
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }
  return (
    <div className="space-y-1.5">
      <span className="text-sm font-medium text-ink">{label}</span>
      <div className="flex items-center gap-2">
        <label
          htmlFor={id}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-sm font-medium hover:bg-canvas has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-600"
        >
          <Upload size={14} aria-hidden="true" />
          {asset ? 'Replace' : 'Upload'}
          <input
            id={id}
            type="file"
            accept={accept}
            onChange={pick}
            className="sr-only"
          />
        </label>
        {asset && (
          <>
            {asset.kind !== 'lottie' && (
              <img
                src={asset.src}
                alt=""
                className="h-9 w-9 rounded border border-line object-cover"
              />
            )}
            <span className="min-w-0 flex-1 truncate text-xs text-ink-soft">
              {asset.name}
            </span>
            <button
              type="button"
              aria-label={`Remove ${asset.name}`}
              onClick={() => {
                onChange(null)
                setError('')
              }}
              className="rounded-md p-1.5 text-ink-soft hover:bg-canvas hover:text-red-600"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
      {hint && !error && <p className="text-xs text-ink-soft">{hint}</p>}
      {error && (
        <p role="alert" className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
