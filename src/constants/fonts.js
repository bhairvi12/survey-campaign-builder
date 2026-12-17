/** Font families offered in every typography control. Figtree is loaded in index.html; the rest are system fonts. */
export const FONT_OPTIONS = [
  { label: 'Figtree', value: "'Figtree', system-ui, sans-serif" },
  { label: 'System UI', value: 'system-ui, -apple-system, Segoe UI, sans-serif' },
  { label: 'Verdana', value: 'Verdana, Geneva, sans-serif' },
  { label: 'Trebuchet MS', value: "'Trebuchet MS', Helvetica, sans-serif" },
  { label: 'Georgia', value: 'Georgia, Times, serif' },
  { label: 'Courier New', value: "'Courier New', Courier, monospace" },
]

export const FONT_WEIGHTS = [
  { label: 'Light', value: 300 },
  { label: 'Regular', value: 400 },
  { label: 'Medium', value: 500 },
  { label: 'Semibold', value: 600 },
  { label: 'Bold', value: 700 },
  { label: 'Extra bold', value: 800 },
]

export const DEFAULT_FONT = FONT_OPTIONS[0].value
