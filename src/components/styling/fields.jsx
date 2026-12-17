import { FONT_OPTIONS } from '../../constants/fonts.js'
import { useStyle } from '../../store/useCampaignStore.js'
import BoxSpacingInput from '../controls/BoxSpacingInput.jsx'
import ColorField from '../controls/ColorField.jsx'
import { SelectField } from '../controls/Field.jsx'
import SegmentedControl from '../controls/SegmentedControl.jsx'
import SliderField from '../controls/SliderField.jsx'
import ToggleField from '../controls/ToggleField.jsx'
import TypographyEditor from '../controls/TypographyEditor.jsx'

/** Controls bound directly to a style path, so panels stay declarative. */
export const SColor = ({ path, label }) => {
  const [v, set] = useStyle(path)
  return <ColorField label={label} value={v} onChange={set} />
}
export const SSlider = ({ path, label, ...rest }) => {
  const [v, set] = useStyle(path)
  return <SliderField label={label} value={v} onChange={set} {...rest} />
}
export const SToggle = ({ path, label }) => {
  const [v, set] = useStyle(path)
  return <ToggleField label={label} checked={v} onChange={set} />
}
export const SSegment = ({ path, label, options }) => {
  const [v, set] = useStyle(path)
  return <SegmentedControl label={label} value={v} onChange={set} options={options} />
}
export const SFont = ({ path, label = 'Font family' }) => {
  const [v, set] = useStyle(path)
  return <SelectField label={label} value={v} onChange={set} options={FONT_OPTIONS} />
}
export const SSpacing = ({ path, label, keys, max }) => {
  const [v, set] = useStyle(path)
  return <BoxSpacingInput label={label} value={v} onChange={set} keys={keys} max={max} />
}
export const STypography = ({ path }) => {
  const [v, set] = useStyle(path)
  return <TypographyEditor value={v} onChange={set} />
}
