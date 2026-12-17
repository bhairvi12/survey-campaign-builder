import { CORNER_KEYS } from '../../utils/styleHelpers.js'
import Accordion from '../controls/Accordion.jsx'
import { useStyle } from '../../store/useCampaignStore.js'
import { SColor, SFont, SSegment, SSlider, SSpacing, SToggle } from './fields.jsx'

const ALIGN = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
]

/** Shared by the CTA button and the Thank You button. */
export function ButtonStyleEditor({ base }) {
  const p = (k) => [...base, k]
  const [full] = useStyle(p('fullWidth'))
  return (
    <>
      <SToggle path={p('fullWidth')} label="Occupy full width" />
      <SColor path={p('borderColor')} label="Border color" />
      <SColor path={p('color')} label="Text color" />
      <SColor path={p('backgroundColor')} label="Background color" />
      <SFont path={p('fontFamily')} />
      <SSlider path={p('fontSize')} label="Font size" min={10} max={32} unit="px" />
      <SToggle path={p('bold')} label="Bold" />
      <SToggle path={p('italic')} label="Italic" />
      <SToggle path={p('underline')} label="Underline" />
      <SSlider path={p('height')} label="Height" min={24} max={96} unit="px" />
      {!full && <SSlider path={p('width')} label="Width" min={60} max={320} unit="px" />}
      <SSlider path={p('borderWidth')} label="Border width" min={0} max={8} unit="px" />
      <SSpacing path={p('radius')} label="Corner radius" keys={CORNER_KEYS} max={60} />
      <SSegment path={p('align')} label="Alignment" options={ALIGN} />
      <SSpacing path={p('margin')} label="Margin" />
    </>
  )
}

export default function CtaPanel() {
  return (
    <Accordion title="CTA button">
      <ButtonStyleEditor base={['cta']} />
    </Accordion>
  )
}
