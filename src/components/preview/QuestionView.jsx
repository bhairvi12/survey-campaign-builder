import { Check } from 'lucide-react'
import { useCampaignStore } from '../../store/useCampaignStore.js'
import {
  JUSTIFY,
  buttonCss,
  cornersCss,
  spacingCss,
  textCss,
} from '../../utils/styleHelpers.js'

export function PreviewButton({ style, onClick, children }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: JUSTIFY[style.align],
        margin: spacingCss(style.margin),
      }}
    >
      <button type="button" onClick={onClick} style={buttonCss(style)}>
        {children}
      </button>
    </div>
  )
}

export default function QuestionView({
  question,
  chosen,
  comment,
  onSelect,
  onComment,
  onSubmit,
}) {
  const s = useCampaignStore((st) => st.styles)
  const { layout } = s.optionList
  const multi = layout === 'checkbox'
  return (
    <div>
      <h2 style={textCss(s.questionTitle)}>{question.title}</h2>
      {question.subtitle && (
        <p style={textCss(s.questionSubtitle)}>{question.subtitle}</p>
      )}
      <div role={multi ? 'group' : 'radiogroup'} aria-label={question.title}>
        {question.options.map((o) => {
          const sel = chosen.includes(o.id)
          const st = sel ? s.selectedOption : s.unselectedOption
          return (
            <button
              key={o.id}
              type="button"
              role={multi ? 'checkbox' : 'radio'}
              aria-checked={sel}
              onClick={() => onSelect(o.id)}
              style={{
                display: 'flex',
                flexDirection: layout === 'alternative' ? 'row-reverse' : 'row',
                alignItems: 'center',
                width: '100%',
                minHeight: s.optionList.height,
                gap: s.optionList.bulletSpacing,
                padding: '0 14px',
                marginBottom: s.optionList.optionSpacing,
                background: st.backgroundColor,
                border: `${st.borderWidth}px solid ${st.borderColor}`,
                borderRadius: cornersCss(s.optionList.radius),
                cursor: 'pointer',
              }}
            >
              {layout !== 'filled' && (
                <span
                  aria-hidden="true"
                  style={{
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                    width: 18,
                    height: 18,
                    borderRadius: multi ? 4 : '50%',
                    border: `2px solid ${sel ? st.borderColor : '#9ca3af'}`,
                    background: sel ? st.borderColor : 'transparent',
                    color: st.backgroundColor,
                  }}
                >
                  {sel &&
                    (multi ? (
                      <Check size={12} strokeWidth={3} />
                    ) : (
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          background: st.backgroundColor,
                        }}
                      />
                    ))}
                </span>
              )}
              <span style={{ ...textCss(st), margin: 0, flex: 1 }}>{o.text}</span>
            </button>
          )
        })}
      </div>
      {question.allowComments && (
        <textarea
          aria-label="Additional comments"
          rows={3}
          value={comment}
          placeholder={question.commentPlaceholder}
          onChange={(e) => onComment(e.target.value)}
          style={{
            ...textCss(s.comment),
            display: 'block',
            width: '100%',
            resize: 'none',
            padding: 10,
            marginTop: 4,
            background: s.comment.backgroundColor,
            border: `${s.comment.borderWidth}px solid ${s.comment.borderColor}`,
            borderRadius: 8,
          }}
        />
      )}
      <PreviewButton style={s.cta} onClick={onSubmit}>
        {question.submitText}
      </PreviewButton>
    </div>
  )
}
