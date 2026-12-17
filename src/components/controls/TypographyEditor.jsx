import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Underline } from 'lucide-react'
import { FONT_OPTIONS, FONT_WEIGHTS } from '../../constants/fonts.js'
import BoxSpacingInput from './BoxSpacingInput.jsx'
import ColorField from './ColorField.jsx'
import { SelectField } from './Field.jsx'
import SegmentedControl from './SegmentedControl.jsx'
import SliderField from './SliderField.jsx'

const ALIGN = [
  { value: 'left', label: <AlignLeft size={14} />, title: 'Align left' },
  { value: 'center', label: <AlignCenter size={14} />, title: 'Align center' },
  { value: 'right', label: <AlignRight size={14} />, title: 'Align right' },
]

/**
 * Reusable text-style editor. Margins show only when `value.margin` exists.
 * Bold on = weight 700 (weight select disabled).
 * @param {{value: import('../../constants/defaultState.js').TypographyStyle, onChange: (v: object) => void}} props
 */
export default function TypographyEditor({ value, onChange }) {
  const set = (patch) => onChange({ ...value, ...patch })
  const toggles = [
    ['bold', Bold, 'Bold'],
    ['italic', Italic, 'Italic'],
    ['underline', Underline, 'Underline'],
  ]
  return (
    <div className="space-y-3">
      <ColorField
        label="Text color"
        value={value.color}
        onChange={(color) => set({ color })}
      />
      <SelectField
        label="Font family"
        value={value.fontFamily}
        onChange={(fontFamily) => set({ fontFamily })}
        options={FONT_OPTIONS}
      />
      <SliderField
        label="Font size"
        value={value.fontSize}
        min={8}
        max={48}
        unit="px"
        onChange={(fontSize) => set({ fontSize })}
      />
      <SelectField
        label="Font weight"
        value={String(value.fontWeight)}
        disabled={value.bold}
        onChange={(w) => set({ fontWeight: Number(w) })}
        options={FONT_WEIGHTS.map((w) => ({ value: String(w.value), label: w.label }))}
      />
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-ink-soft">Font style</span>
        <div className="flex gap-1">
          {toggles.map(([key, Icon, name]) => (
            <button
              key={key}
              type="button"
              aria-pressed={value[key]}
              aria-label={name}
              title={name}
              onClick={() => set({ [key]: !value[key] })}
              className={`rounded-md border p-1.5 ${value[key] ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-line text-ink-soft hover:bg-canvas'}`}
            >
              <Icon size={14} />
            </button>
          ))}
        </div>
      </div>
      <SegmentedControl
        label="Alignment"
        value={value.align}
        onChange={(align) => set({ align })}
        options={ALIGN}
      />
      {value.margin && (
        <BoxSpacingInput
          label="Margin"
          value={value.margin}
          onChange={(margin) => set({ margin })}
        />
      )}
    </div>
  )
}
