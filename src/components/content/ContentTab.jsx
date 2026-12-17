import { useCampaignStore } from '../../store/useCampaignStore.js'
import IntroSection from './IntroSection.jsx'
import QuestionCard from './QuestionCard.jsx'
import ThankYouEditor from './ThankYouEditor.jsx'

export default function ContentTab() {
  const questions = useCampaignStore((s) => s.content.questions)
  return (
    <div className="mx-auto max-w-2xl space-y-3">
      <IntroSection />
      {questions.map((q, i) => (
        <QuestionCard key={q.id} question={q} index={i} />
      ))}
      <ThankYouEditor />
    </div>
  )
}
