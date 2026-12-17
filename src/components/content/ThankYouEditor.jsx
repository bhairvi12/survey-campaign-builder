import { useCampaignStore } from '../../store/useCampaignStore.js'
import { isHttpUrl } from '../../utils/validators.js'
import { SelectField, TextField } from '../controls/Field.jsx'
import FileUpload from '../controls/FileUpload.jsx'
import ToggleField from '../controls/ToggleField.jsx'

export default function ThankYouEditor() {
  const t = useCampaignStore((s) => s.content.thankYou)
  const update = useCampaignStore((s) => s.updateThankYou)
  return (
    <section className="space-y-3 rounded-xl border border-line bg-white p-4">
      <ToggleField
        label="Thank You page"
        hint="Shown after the last question"
        checked={t.enabled}
        onChange={(enabled) => update({ enabled })}
      />
      {t.enabled && (
        <div className="space-y-3 border-t border-line pt-3">
          <FileUpload
            label="Media"
            accept=".png,.jpg,.jpeg,.gif,.json,image/png,image/jpeg,image/gif,application/json"
            lottie
            asset={t.media}
            onChange={(media) => update({ media })}
            hint="PNG, JPG, JPEG, GIF or Lottie JSON. Max 1 MB."
          />
          <TextField
            label="Title"
            value={t.title}
            onChange={(title) => update({ title })}
          />
          <TextField
            label="Subtitle"
            value={t.subtitle}
            multiline
            onChange={(subtitle) => update({ subtitle })}
          />
          <TextField
            label="CTA button text"
            value={t.ctaText}
            onChange={(ctaText) => update({ ctaText })}
          />
          <SelectField
            inline={false}
            label="Redirect on CTA click"
            value={t.redirect.type}
            onChange={(type) => update({ redirect: { ...t.redirect, type } })}
            options={[
              { value: 'url', label: 'Open URL' },
              { value: 'close', label: 'Close survey' },
              { value: 'restart', label: 'Restart survey' },
            ]}
          />
          {t.redirect.type === 'url' && (
            <TextField
              label="URL"
              type="url"
              placeholder="https://example.com"
              value={t.redirect.url}
              error={
                t.redirect.url && !isHttpUrl(t.redirect.url)
                  ? 'Enter a full URL starting with http:// or https://'
                  : ''
              }
              onChange={(url) => update({ redirect: { ...t.redirect, url } })}
            />
          )}
        </div>
      )}
    </section>
  )
}
