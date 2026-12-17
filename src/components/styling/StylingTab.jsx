import AppearancePanel from './AppearancePanel.jsx'
import CommentStylePanel from './CommentStylePanel.jsx'
import CrossPanel from './CrossPanel.jsx'
import CtaPanel from './CtaPanel.jsx'
import OptionStylePanel from './OptionStylePanel.jsx'
import PresetsBar from './PresetsBar.jsx'
import ThankYouStylePanel from './ThankYouStylePanel.jsx'
import TypographyPanel from './TypographyPanel.jsx'

export default function StylingTab() {
  return (
    <div className="mx-auto max-w-2xl space-y-3">
      <PresetsBar />
      <AppearancePanel />
      <TypographyPanel />
      <OptionStylePanel />
      <CommentStylePanel />
      <CtaPanel />
      <CrossPanel />
      <ThankYouStylePanel />
    </div>
  )
}
