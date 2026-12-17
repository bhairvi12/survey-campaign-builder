import Accordion from '../controls/Accordion.jsx'
import { BoxedText } from './OptionStylePanel.jsx'

export default function CommentStylePanel() {
  return (
    <Accordion title="Additional comment box">
      <BoxedText base="comment" />
    </Accordion>
  )
}
