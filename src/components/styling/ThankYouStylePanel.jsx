import Accordion from '../controls/Accordion.jsx'
import { SSlider, SSpacing, STypography } from './fields.jsx'
import { ButtonStyleEditor } from './CtaPanel.jsx'

export default function ThankYouStylePanel() {
  return (
    <>
      <Accordion title="Thank You title">
        <STypography path={['thankYou', 'title']} />
      </Accordion>
      <Accordion title="Thank You subtitle">
        <STypography path={['thankYou', 'subtitle']} />
      </Accordion>
      <Accordion title="Thank You image">
        <SSlider
          path={['thankYou', 'image', 'width']}
          label="Width"
          min={40}
          max={300}
          unit="px"
        />
        <SSlider
          path={['thankYou', 'image', 'height']}
          label="Height"
          min={40}
          max={300}
          unit="px"
        />
        <SSpacing path={['thankYou', 'image', 'margin']} label="Margin" />
      </Accordion>
      <Accordion title="Thank You button">
        <ButtonStyleEditor base={['thankYou', 'button']} />
      </Accordion>
    </>
  )
}
