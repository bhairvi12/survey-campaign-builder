import { PRESETS, buildPreset } from '../../constants/presets.js'
import { useCampaignStore } from '../../store/useCampaignStore.js'

export default function PresetsBar() {
  const applyStyles = useCampaignStore((s) => s.applyStyles)
  return (
    <section className="rounded-xl border border-line bg-white p-4">
      <h2 className="text-sm font-semibold">Style presets</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() =>
              applyStyles(buildPreset(p, useCampaignStore.getState().styles))
            }
            className="rounded-lg border border-line px-3 py-1.5 text-sm font-medium hover:border-brand-600 hover:text-brand-700"
          >
            {p.label}
          </button>
        ))}
      </div>
    </section>
  )
}
