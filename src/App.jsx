import { useEffect, useState } from 'react'
import { AlertTriangle, FileText, Palette } from 'lucide-react'
import Header from './components/layout/Header.jsx'
import Tabs from './components/layout/Tabs.jsx'
import SplitPane from './components/layout/SplitPane.jsx'
import ContentTab from './components/content/ContentTab.jsx'
import StylingTab from './components/styling/StylingTab.jsx'
import PreviewPanel from './components/preview/PreviewPanel.jsx'
import { useCampaignStore } from './store/useCampaignStore.js'

const TABS = [
  { id: 'content', label: 'Content', icon: FileText },
  { id: 'styling', label: 'Styling', icon: Palette },
]

function StorageWarning() {
  const message = useCampaignStore((s) => s.persistError)
  if (!message) return null
  return (
    <div
      role="alert"
      className="flex items-center gap-2 border-b border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900 sm:px-6"
    >
      <AlertTriangle size={16} aria-hidden="true" />
      {message}
    </div>
  )
}

function EditorArea({ activeTab, onTabChange }) {
  return (
    <>
      <Tabs tabs={TABS} active={activeTab} onChange={onTabChange} />
      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={0}
        className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6"
      >
        {activeTab === 'content' ? <ContentTab /> : <StylingTab />}
      </div>
    </>
  )
}

/** Ctrl/Cmd+Z and Ctrl/Cmd+Shift+Z (or Ctrl+Y), except while typing in a field. */
function useHistoryShortcuts() {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (!(event.ctrlKey || event.metaKey)) return
      const target = event.target
      const typing =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
      if (typing) return

      const key = event.key.toLowerCase()
      const { undo, redo } = useCampaignStore.getState()
      if (key === 'z' && !event.shiftKey) undo()
      else if ((key === 'z' && event.shiftKey) || key === 'y') redo()
      else return
      event.preventDefault()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}

export default function App() {
  const [activeTab, setActiveTab] = useState('content')
  useHistoryShortcuts()

  return (
    <div className="flex min-h-full flex-col lg:h-full lg:overflow-hidden">
      <Header />
      <StorageWarning />
      <SplitPane
        editor={<EditorArea activeTab={activeTab} onTabChange={setActiveTab} />}
        preview={<PreviewPanel />}
      />
    </div>
  )
}
