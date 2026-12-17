import { CORNER_KEYS } from '../../utils/styleHelpers.js'
import Accordion from '../controls/Accordion.jsx'
import { SColor, SSlider, SSpacing } from './fields.jsx'

export default function AppearancePanel() {
  return (
    <Accordion title="Appearance" defaultOpen>
      <SColor path={['appearance', 'backgroundColor']} label="Background color" />
      <SSpacing
        path={['appearance', 'radius']}
        label="Corner radius"
        keys={CORNER_KEYS}
        max={60}
      />
      <SSlider
        path={['appearance', 'delay']}
        label="Display delay"
        min={0}
        max={10}
        step={0.5}
        unit="s"
      />
      <SColor path={['appearance', 'backdropColor']} label="Backdrop color" />
      <SSlider
        path={['appearance', 'backdropOpacity']}
        label="Backdrop opacity"
        min={0}
        max={100}
        unit="%"
      />
    </Accordion>
  )
}
