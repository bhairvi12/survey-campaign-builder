import { Lottie } from 'lottie-react'
import { useMemo } from 'react'
import { useCampaignStore } from '../../store/useCampaignStore.js'
import { spacingCss, textCss } from '../../utils/styleHelpers.js'
import { PreviewButton } from './QuestionView.jsx'

export default function ThankYouView({ onCta }) {
  const t = useCampaignStore((s) => s.content.thankYou)
  const s = useCampaignStore((st) => st.styles.thankYou)
  const animation = useMemo(() => {
    if (t.media?.kind !== 'lottie') return null
    try {
      return JSON.parse(t.media.src)
    } catch {
      return null
    }
  }, [t.media])
  const box = {
    width: s.image.width,
    height: s.image.height,
    maxWidth: '100%',
    margin: spacingCss(s.image.margin),
  }
  return (
    <div>
      {t.media && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          {animation ? (
            <Lottie animationData={animation} loop style={box} />
          ) : (
            t.media.kind !== 'lottie' && (
              <img src={t.media.src} alt="" style={{ ...box, objectFit: 'contain' }} />
            )
          )}
        </div>
      )}
      <h2 style={textCss(s.title)}>{t.title}</h2>
      <p style={textCss(s.subtitle)}>{t.subtitle}</p>
      <PreviewButton style={s.button} onClick={onCta}>
        {t.ctaText}
      </PreviewButton>
    </div>
  )
}
