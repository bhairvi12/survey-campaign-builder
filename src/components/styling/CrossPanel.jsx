import { CROSS_STYLES } from '../../constants/crossStyles.js'
import { useStyle } from '../../store/useCampaignStore.js'
import Accordion from '../controls/Accordion.jsx'
import FileUpload from '../controls/FileUpload.jsx'
import { SColor, SSegment, SSlider, SSpacing, SToggle } from './fields.jsx'

export default function CrossPanel() {
  const [icon, setIcon] = useStyle(['cross', 'customIcon'])
  return (
    <Accordion title="Cross button">
      <SToggle path={['cross', 'enabled']} label="Show cross button" />
      <SSegment
        path={['cross', 'style']}
        label="Style"
        options={CROSS_STYLES.map((s) => ({ value: s.id, label: s.label }))}
      />
      <FileUpload
        label="Custom cross icon"
        accept=".png,.jpg,.jpeg,.gif,image/png,image/jpeg,image/gif"
        asset={icon}
        onChange={setIcon}
        hint="Replaces the style above. Max 1 MB."
      />
      <SColor path={['cross', 'color']} label="Cross color" />
      <SColor path={['cross', 'fillColor']} label="Fill color" />
      <SColor path={['cross', 'strokeColor']} label="Stroke color" />
      <SSlider path={['cross', 'size']} label="Size" min={14} max={64} unit="px" />
      <SSpacing path={['cross', 'margin']} label="Margin" />
    </Accordion>
  )
}
