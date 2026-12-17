import { useCampaignStore } from '../../store/useCampaignStore.js'
import Accordion from '../controls/Accordion.jsx'
import { TextField } from '../controls/Field.jsx'
import ToggleField from '../controls/ToggleField.jsx'
import LogicEditor from './LogicEditor.jsx'
import OptionsEditor from './OptionsEditor.jsx'

export default function QuestionCard({ question, index }) {
  const update = useCampaignStore((s) => s.updateQuestion)
  const set = (patch) => update(question.id, patch)
  return (
    <Accordion
      title={`Question ${index + 1}${question.title ? ` · ${question.title.slice(0, 32)}` : ''}`}
      defaultOpen={index === 0}
    >
      <TextField
        label="Title"
        value={question.title}
        onChange={(title) => set({ title })}
      />
      <TextField
        label="Subtitle"
        value={question.subtitle}
        multiline
        onChange={(subtitle) => set({ subtitle })}
      />
      <OptionsEditor question={question} />
      <ToggleField
        label="Additional comments"
        hint="Shows a comment box in the preview"
        checked={question.allowComments}
        onChange={(allowComments) => set({ allowComments })}
      />
      {question.allowComments && (
        <TextField
          label="Comment placeholder"
          value={question.commentPlaceholder}
          onChange={(commentPlaceholder) => set({ commentPlaceholder })}
        />
      )}
      <LogicEditor question={question} index={index} />
      <TextField
        label="Submit button text"
        value={question.submitText}
        onChange={(submitText) => set({ submitText })}
      />
    </Accordion>
  )
}
