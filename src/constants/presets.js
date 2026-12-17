import { FONT_OPTIONS } from './fonts.js'
import { createCorners, createDefaultStyles } from './defaultState.js'
import { deepMerge } from '../utils/styleHelpers.js'

const btn = (bg, fg, r, extra = {}) => ({
  backgroundColor: bg,
  borderColor: bg,
  color: fg,
  radius: createCorners(r),
  ...extra,
})
const both = (o) => ({ cta: o, thankYou: { button: o } })
const merge = (...parts) => parts.reduce((a, b) => deepMerge(a, b), {})

export const PRESETS = [
  { id: 'light', label: 'Light', overrides: {} },
  {
    id: 'dark',
    label: 'Dark',
    overrides: merge(
      {
        appearance: { backgroundColor: '#111827', backdropOpacity: 70 },
        questionTitle: { color: '#f9fafb' },
        questionSubtitle: { color: '#9ca3af' },
        selectedOption: {
          borderColor: '#60a5fa',
          backgroundColor: '#1e3a5f',
          color: '#bfdbfe',
        },
        unselectedOption: {
          borderColor: '#374151',
          backgroundColor: '#1f2937',
          color: '#e5e7eb',
        },
        comment: { borderColor: '#374151', backgroundColor: '#1f2937', color: '#f9fafb' },
        cross: { color: '#e5e7eb', fillColor: '#1f2937', strokeColor: '#374151' },
        thankYou: { title: { color: '#f9fafb' }, subtitle: { color: '#9ca3af' } },
      },
      both(btn('#3b82f6', '#ffffff', 12)),
    ),
  },
  {
    id: 'minimal',
    label: 'Minimal',
    overrides: merge(
      {
        appearance: { radius: createCorners(4), backdropOpacity: 35 },
        optionList: { layout: 'filled', radius: createCorners(4) },
        selectedOption: {
          borderColor: '#111827',
          backgroundColor: '#111827',
          color: '#ffffff',
          borderWidth: 1,
        },
        unselectedOption: { backgroundColor: '#f3f4f6', borderColor: '#f3f4f6' },
        cross: { style: 'plain' },
      },
      both(btn('#111827', '#ffffff', 4)),
    ),
  },
  {
    id: 'playful',
    label: 'Playful',
    overrides: merge(
      {
        appearance: { backgroundColor: '#fff7ed', radius: createCorners(32) },
        questionTitle: {
          color: '#7c3aed',
          fontFamily: FONT_OPTIONS[3].value,
          fontSize: 22,
          bold: true,
        },
        optionList: { radius: createCorners(24), layout: 'checkbox' },
        selectedOption: {
          borderColor: '#ec4899',
          backgroundColor: '#fdf2f8',
          color: '#be185d',
        },
        cross: {
          style: 'bold',
          color: '#ffffff',
          fillColor: '#ec4899',
          strokeColor: '#ec4899',
        },
        thankYou: { title: { color: '#7c3aed', fontFamily: FONT_OPTIONS[3].value } },
      },
      both(
        btn('#ec4899', '#ffffff', 28, { fontFamily: FONT_OPTIONS[3].value, bold: true }),
      ),
    ),
  },
]

/** Preset styles on top of the defaults; keeps the user's uploaded cross icon. */
export const buildPreset = (preset, current) => {
  const styles = deepMerge(createDefaultStyles(), preset.overrides)
  return { ...styles, cross: { ...styles.cross, customIcon: current.cross.customIcon } }
}
