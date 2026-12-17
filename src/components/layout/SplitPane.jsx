/**
 * Two-column workspace: scrollable editor on the left, sticky preview on the right.
 * Below the `lg` breakpoint the preview stacks under the editor.
 * @param {import('react').ReactNode} editor
 * @param {import('react').ReactNode} preview
 */
export default function SplitPane({ editor, preview }) {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(380px,460px)] lg:grid-rows-[minmax(0,1fr)] lg:overflow-hidden">
      <section className="flex min-h-0 min-w-0 flex-col bg-canvas">{editor}</section>
      <aside
        aria-label="Live mobile preview"
        className="min-h-[640px] border-t border-line bg-[#e9edf3] lg:min-h-0 lg:border-l lg:border-t-0"
      >
        {preview}
      </aside>
    </div>
  )
}
