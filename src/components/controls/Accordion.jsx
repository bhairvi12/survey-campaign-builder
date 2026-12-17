import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

/** Collapsible section. @param {{title: string, defaultOpen?: boolean, children: import('react').ReactNode}} props */
export default function Accordion({ title, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <section className="rounded-xl border border-line bg-white">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold"
        >
          {title}
          <ChevronDown
            size={16}
            aria-hidden="true"
            className={`text-ink-soft transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </h3>
      {open && (
        <div id={id} className="space-y-3 border-t border-line px-4 py-4">
          {children}
        </div>
      )}
    </section>
  )
}
