import Accordion from '../controls/Accordion.jsx'
import { STypography } from './fields.jsx'

export default function TypographyPanel() {
  return (
    <>
      <Accordion title="Question title">
        <STypography path={['questionTitle']} />
      </Accordion>
      <Accordion title="Question subtitle">
        <STypography path={['questionSubtitle']} />
      </Accordion>
    </>
  )
}
