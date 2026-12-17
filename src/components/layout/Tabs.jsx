import { useRef } from 'react'

/**
 * Accessible tab bar (WAI-ARIA tabs pattern with arrow-key navigation).
 * @param {{ id: string, label: string, icon?: import('react').ElementType }[]} tabs
 * @param {string} active  id of the active tab
 * @param {(id: string) => void} onChange
 */
export default function Tabs({ tabs, active, onChange }) {
  const refs = useRef([])

  const onKeyDown = (event, index) => {
    const last = tabs.length - 1
    let next = null
    if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
    if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    onChange(tabs[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div
      role="tablist"
      aria-label="Campaign settings"
      className="flex gap-1 border-b border-line bg-white px-4 sm:px-6"
    >
      {tabs.map((tab, index) => {
        const selected = tab.id === active
        const Icon = tab.icon
        return (
          <button
            key={tab.id}
            ref={(el) => (refs.current[index] = el)}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={`-mb-px flex items-center gap-2 border-b-2 px-3 py-3 text-sm font-medium transition-colors ${
              selected
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-ink-soft hover:text-ink'
            }`}
          >
            {Icon && <Icon size={16} aria-hidden="true" />}
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
