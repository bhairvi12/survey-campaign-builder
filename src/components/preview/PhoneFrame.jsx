/**
 * Smartphone bezel that hosts the preview screen.
 * @param {import('react').ReactNode} children  content rendered inside the screen
 * @param {number} [width=320]  device width in px (device switching arrives in Phase 7)
 * @param {number} [aspect=19.5/9]  height / width ratio of the screen
 */
export default function PhoneFrame({ children, width = 320, aspect = 19.5 / 9 }) {
  return (
    <div
      className="relative shrink-0 rounded-[2.75rem] bg-[#10141c] p-[10px] shadow-[0_24px_48px_-16px_rgba(16,20,28,0.45)]"
      style={{ width: width + 20 }}
    >
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[18px] z-20 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-[#10141c]"
      />
      <div
        className="relative overflow-hidden rounded-[2.1rem] bg-white"
        style={{ width, height: Math.round(width * aspect) }}
      >
        {children}
      </div>
    </div>
  )
}
