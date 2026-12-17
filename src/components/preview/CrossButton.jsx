import { CROSS_STYLES } from '../../constants/crossStyles.js'
import { useCampaignStore } from '../../store/useCampaignStore.js'

export default function CrossButton({ onClick }) {
  const c = useCampaignStore((s) => s.styles.cross)
  const look = CROSS_STYLES.find((s) => s.id === c.style) ?? CROSS_STYLES[0]
  const m = c.margin
  return (
    <button
      type="button"
      aria-label="Close survey"
      onClick={onClick}
      className="absolute z-10 grid place-items-center p-0"
      style={{
        top: m.top,
        right: m.right,
        marginLeft: m.left,
        marginBottom: m.bottom,
        width: c.size,
        height: c.size,
        background: 'none',
        border: 0,
        cursor: 'pointer',
      }}
    >
      {c.customIcon ? (
        <img
          src={c.customIcon.src}
          alt=""
          style={{ width: c.size, height: c.size, objectFit: 'contain' }}
        />
      ) : (
        <svg viewBox="0 0 24 24" width={c.size} height={c.size} aria-hidden="true">
          {look.shape === 'circle' && (
            <circle
              cx="12"
              cy="12"
              r="11"
              fill={look.filled ? c.fillColor : 'none'}
              stroke={c.strokeColor}
              strokeWidth="1.2"
            />
          )}
          {look.shape === 'rounded' && (
            <rect
              x="1"
              y="1"
              width="22"
              height="22"
              rx="6"
              fill={look.filled ? c.fillColor : 'none'}
              stroke={c.strokeColor}
              strokeWidth="1.2"
            />
          )}
          <path
            d="M8 8l8 8M16 8l-8 8"
            stroke={c.color}
            strokeWidth={look.thick}
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      )}
    </button>
  )
}
