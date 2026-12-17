import { useRef, useState } from 'react'
import { ClipboardList, Download, Redo2, RotateCcw, Undo2, Upload } from 'lucide-react'
import { createDefaultStyles } from '../../constants/defaultState.js'
import { deepMerge } from '../../utils/styleHelpers.js'
import { isCampaignShape, pruneLogic } from '../../utils/validators.js'
import {
  selectCanRedo,
  selectCanUndo,
  useCampaignStore,
} from '../../store/useCampaignStore.js'

function IconButton({ label, onClick, disabled, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-ink-soft transition-colors hover:bg-canvas hover:text-ink disabled:pointer-events-none disabled:opacity-40"
    >
      {children}
    </button>
  )
}

/** Top bar: brand on the left, history and reset actions on the right. */
export default function Header() {
  const canUndo = useCampaignStore(selectCanUndo)
  const canRedo = useCampaignStore(selectCanRedo)
  const undo = useCampaignStore((s) => s.undo)
  const redo = useCampaignStore((s) => s.redo)
  const resetToDefaults = useCampaignStore((s) => s.resetToDefaults)
  const loadCampaign = useCampaignStore((s) => s.loadCampaign)

  const handleReset = () => {
    const ok = window.confirm(
      'Reset the campaign to its defaults? You can undo this right after.',
    )
    if (ok) resetToDefaults()
  }

  const fileRef = useRef(null)
  const [notice, setNotice] = useState({ text: '', error: false })
  const say = (text, error = false) => {
    setNotice({ text, error })
    setTimeout(() => setNotice({ text: '', error: false }), 4000)
  }

  const exportJson = () => {
    const { content, styles } = useCampaignStore.getState()
    const url = URL.createObjectURL(
      new Blob([JSON.stringify({ content, styles }, null, 2)], {
        type: 'application/json',
      }),
    )
    const a = Object.assign(document.createElement('a'), {
      href: url,
      download: 'survey-campaign.json',
    })
    a.click()
    URL.revokeObjectURL(url)
    say('Campaign exported.')
  }
  const importJson = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      if (!isCampaignShape(data)) throw new Error('This is not a valid campaign file.')
      const base = useCampaignStore.getState()
      loadCampaign({
        content: {
          archivedQuestions: [],
          ...data.content,
          questions: pruneLogic(data.content.questions),
          thankYou: deepMerge(base.content.thankYou, data.content.thankYou),
        },
        styles: deepMerge(createDefaultStyles(), data.styles),
      })
      say('Campaign imported.')
    } catch (err) {
      say(
        err instanceof SyntaxError
          ? 'Import failed: the file is not valid JSON.'
          : `Import failed: ${err.message}`,
        true,
      )
    }
  }

  return (
    <header className="relative flex h-14 shrink-0 items-center justify-between border-b border-line bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">
          <ClipboardList size={18} aria-hidden="true" />
        </span>
        <div className="leading-tight">
          <h1 className="text-sm font-semibold">Survey Campaign Builder</h1>
          <p className="text-xs text-ink-soft">In-app popup survey</p>
        </div>
      </div>

      <div
        className="flex items-center gap-1"
        role="toolbar"
        aria-label="Campaign actions"
      >
        <IconButton label="Undo (Ctrl+Z)" onClick={undo} disabled={!canUndo}>
          <Undo2 size={16} aria-hidden="true" />
          <span className="hidden sm:inline">Undo</span>
        </IconButton>
        <IconButton label="Redo (Ctrl+Shift+Z)" onClick={redo} disabled={!canRedo}>
          <Redo2 size={16} aria-hidden="true" />
          <span className="hidden sm:inline">Redo</span>
        </IconButton>
        <span className="mx-1 h-5 w-px bg-line" aria-hidden="true" />
        <IconButton label="Export JSON" onClick={exportJson}>
          <Download size={16} aria-hidden="true" />
          <span className="hidden md:inline">Export</span>
        </IconButton>
        <IconButton label="Import JSON" onClick={() => fileRef.current?.click()}>
          <Upload size={16} aria-hidden="true" />
          <span className="hidden md:inline">Import</span>
        </IconButton>
        <input
          ref={fileRef}
          type="file"
          accept=".json,application/json"
          onChange={importJson}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
        />
        <span className="mx-1 h-5 w-px bg-line" aria-hidden="true" />
        <IconButton label="Reset to defaults" onClick={handleReset}>
          <RotateCcw size={16} aria-hidden="true" />
          <span className="hidden sm:inline">Reset</span>
        </IconButton>
      </div>
      <p
        role="status"
        aria-live="polite"
        className={`absolute top-14 right-4 z-30 rounded-b-lg px-3 py-1.5 text-xs ${notice.text ? (notice.error ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white') : 'hidden'}`}
      >
        {notice.text}
      </p>
    </header>
  )
}
