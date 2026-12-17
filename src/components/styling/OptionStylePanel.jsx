import { CORNER_KEYS } from '../../utils/styleHelpers.js'
import Accordion from '../controls/Accordion.jsx'
import { SColor, SSegment, SSlider, SSpacing, STypography } from './fields.jsx'

const LAYOUTS = [
  { value: 'radio', label: 'Radio' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'filled', label: 'Filled' },
  { value: 'alternative', label: 'Alt' },
]

function BoxedText({ base }) {
  return (
    <>
      <SColor path={[base, 'borderColor']} label="Border color" />
      <SColor path={[base, 'backgroundColor']} label="Background color" />
      <SSlider
        path={[base, 'borderWidth']}
        label="Border width"
        min={0}
        max={8}
        unit="px"
      />
      <STypography path={[base]} />
    </>
  )
}
export { BoxedText }

export default function OptionStylePanel() {
  return (
    <>
      <Accordion title="Option list">
        <SSegment path={['optionList', 'layout']} label="Layout" options={LAYOUTS} />
        <SSlider
          path={['optionList', 'height']}
          label="Option height"
          min={28}
          max={96}
          unit="px"
        />
        <SSlider
          path={['optionList', 'bulletSpacing']}
          label="Bullet spacing"
          min={0}
          max={40}
          unit="px"
        />
        <SSlider
          path={['optionList', 'optionSpacing']}
          label="Option spacing"
          min={0}
          max={40}
          unit="px"
        />
        <SSpacing
          path={['optionList', 'radius']}
          label="Corner radius"
          keys={CORNER_KEYS}
          max={60}
        />
      </Accordion>
      <Accordion title="Selected option">
        <BoxedText base="selectedOption" />
      </Accordion>
      <Accordion title="Unselected option">
        <BoxedText base="unselectedOption" />
      </Accordion>
    </>
  )
}
