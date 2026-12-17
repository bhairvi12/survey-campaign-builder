import { useCampaignStore } from '../../store/useCampaignStore.js'
import { cornersCss } from '../../utils/styleHelpers.js'
import CrossButton from './CrossButton.jsx'

/** Dimmed backdrop + popup card laid over the mock app. */
export default function SurveyModal({ open, onClose, children }) {
  const a = useCampaignStore((s) => s.styles.appearance)
  const cross = useCampaignStore((s) => s.styles.cross)
  const top = cross.enabled ? Math.max(20, cross.size + cross.margin.top + 4) : 20
  return (
    <div
      className="absolute inset-0 z-10 flex items-center justify-center"
      style={{ pointerEvents: open ? 'auto' : 'none' }}
      aria-hidden={!open}
    >
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: a.backdropColor,
          opacity: open ? a.backdropOpacity / 100 : 0,
        }}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Survey preview"
        className="relative max-h-[88%] w-[calc(100%-32px)] overflow-y-auto transition-all duration-300"
        style={{
          background: a.backgroundColor,
          borderRadius: cornersCss(a.radius),
          padding: `${top}px 20px 20px`,
          opacity: open ? 1 : 0,
          transform: open ? 'translateY(0)' : 'translateY(16px)',
        }}
      >
        {cross.enabled && <CrossButton onClick={onClose} />}
        {children}
      </div>
    </div>
  )
}
