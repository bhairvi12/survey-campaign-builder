/**
 * Single source of truth for the shape of a campaign and its default values.
 *
 * A campaign has two independent halves:
 *   content  what the survey says (questions, options, logic, Thank You copy)
 *   styles   how it looks (colors, typography, spacing, buttons)
 *
 * The number of survey pages is NOT stored. It is `content.questions.length`,
 * so the count and the questions can never drift apart.
 */
import { DEFAULT_FONT } from './fonts.js'

/** Logic target meaning "finish the survey and show the Thank You page". */
export const LOGIC_THANK_YOU = '__thank_you__'

/**
 * @typedef {Object} Option
 * @property {string} id    stable id, safe to use as a React key
 * @property {string} text
 */

/**
 * "If `optionId` is selected, go to `targetId`."
 * `targetId` is a later question id or LOGIC_THANK_YOU. Only forward jumps are
 * allowed, which makes infinite loops impossible.
 * @typedef {Object} LogicRule
 * @property {string} id
 * @property {string} optionId
 * @property {string} targetId
 */

/**
 * Uploaded media. `src` is a data URL for images/GIFs and the raw JSON text for
 * Lottie. Data URLs (not object URLs) survive page reloads in localStorage.
 * @typedef {Object} MediaAsset
 * @property {'image'|'gif'|'lottie'} kind
 * @property {string} name
 * @property {string} mimeType
 * @property {number} size   bytes
 * @property {string} src
 */

/**
 * @typedef {Object} Question
 * @property {string} id
 * @property {string} title
 * @property {string} subtitle
 * @property {Option[]} options   always at least 2
 * @property {boolean} allowComments
 * @property {string} commentPlaceholder
 * @property {LogicRule[]} logic
 * @property {string} submitText
 */

/**
 * @typedef {Object} Redirect
 * @property {'url'|'close'|'restart'} type
 * @property {string} url   used when type is 'url'
 */

/**
 * @typedef {Object} ThankYouContent
 * @property {boolean} enabled
 * @property {MediaAsset|null} media
 * @property {string} title
 * @property {string} subtitle
 * @property {string} ctaText
 * @property {Redirect} redirect
 */

/**
 * @typedef {Object} Content
 * @property {Question[]} questions           the active questions, in order
 * @property {Question[]} archivedQuestions   questions removed by lowering the count; restored when it is raised again
 * @property {ThankYouContent} thankYou
 */

/** @typedef {{ top: number, right: number, bottom: number, left: number }} Spacing */
/** @typedef {{ topLeft: number, topRight: number, bottomRight: number, bottomLeft: number }} Corners */

/**
 * Text appearance. `margin` is present only where the design needs it.
 * Rendered weight is `bold ? 700 : fontWeight` (see effectiveFontWeight).
 * @typedef {Object} TypographyStyle
 * @property {string} color
 * @property {string} fontFamily
 * @property {number} fontSize      px
 * @property {number} fontWeight
 * @property {boolean} bold
 * @property {boolean} italic
 * @property {boolean} underline
 * @property {'left'|'center'|'right'} align
 * @property {Spacing} [margin]
 */

/**
 * Option and comment boxes: typography plus a border and background.
 * @typedef {TypographyStyle & { borderColor: string, backgroundColor: string, borderWidth: number }} BoxedTextStyle
 */

/**
 * @typedef {Object} ButtonStyle
 * @property {boolean} fullWidth
 * @property {string} borderColor
 * @property {string} color
 * @property {string} backgroundColor
 * @property {string} fontFamily
 * @property {number} fontSize
 * @property {number} fontWeight
 * @property {boolean} bold
 * @property {boolean} italic
 * @property {boolean} underline
 * @property {number} height
 * @property {number} width        px, used when fullWidth is off
 * @property {number} borderWidth
 * @property {Corners} radius
 * @property {'left'|'center'|'right'} align
 * @property {Spacing} margin
 */

/**
 * @typedef {Object} Styles
 * @property {{ backgroundColor: string, radius: Corners, delay: number, backdropColor: string, backdropOpacity: number }} appearance  delay in seconds, opacity 0-100
 * @property {TypographyStyle} questionTitle
 * @property {TypographyStyle} questionSubtitle
 * @property {{ layout: 'radio'|'checkbox'|'filled'|'alternative', height: number, bulletSpacing: number, optionSpacing: number, radius: Corners }} optionList
 * @property {BoxedTextStyle} selectedOption
 * @property {BoxedTextStyle} unselectedOption
 * @property {BoxedTextStyle} comment
 * @property {ButtonStyle} cta
 * @property {{ enabled: boolean, style: string, customIcon: MediaAsset|null, color: string, fillColor: string, strokeColor: string, size: number, margin: Spacing }} cross
 * @property {{ title: TypographyStyle, subtitle: TypographyStyle, image: { width: number, height: number, margin: Spacing }, button: ButtonStyle }} thankYou
 */

/**
 * @typedef {Object} Campaign
 * @property {Content} content
 * @property {Styles} styles
 */

/* ---------- id and shape factories ---------- */

/** @param {string} prefix */
export const createId = (prefix) => {
  const random =
    globalThis.crypto?.randomUUID?.().replace(/-/g, '') ??
    Math.random().toString(36).slice(2) + Date.now().toString(36)
  return `${prefix}_${random.slice(0, 12)}`
}

/** @returns {Spacing} */
export const createSpacing = (all = 0) => ({
  top: all,
  right: all,
  bottom: all,
  left: all,
})

/** @returns {Corners} */
export const createCorners = (all = 0) => ({
  topLeft: all,
  topRight: all,
  bottomRight: all,
  bottomLeft: all,
})

/** @returns {Option} */
export const createOption = (text = 'New option') => ({ id: createId('opt'), text })

/** @returns {LogicRule} */
export const createLogicRule = (optionId, targetId = LOGIC_THANK_YOU) => ({
  id: createId('rule'),
  optionId,
  targetId,
})

/**
 * @param {Partial<Question>} [overrides]
 * @returns {Question}
 */
export const createQuestion = (overrides = {}) => ({
  id: createId('q'),
  title: 'New question',
  subtitle: '',
  options: [createOption('Option 1'), createOption('Option 2')],
  allowComments: false,
  commentPlaceholder: 'Add a comment (optional)',
  logic: [],
  submitText: 'Next',
  ...overrides,
})

/* ---------- default styles ---------- */

/** @returns {TypographyStyle} */
const createTypography = (overrides = {}) => ({
  color: '#111827',
  fontFamily: DEFAULT_FONT,
  fontSize: 14,
  fontWeight: 400,
  bold: false,
  italic: false,
  underline: false,
  align: 'left',
  ...overrides,
})

/** @returns {BoxedTextStyle} */
const createBoxedText = (overrides = {}) => ({
  ...createTypography(),
  borderColor: '#e5e7eb',
  backgroundColor: '#ffffff',
  borderWidth: 1,
  ...overrides,
})

/** @returns {ButtonStyle} */
const createButtonStyle = (overrides = {}) => ({
  fullWidth: true,
  borderColor: '#2563eb',
  color: '#ffffff',
  backgroundColor: '#2563eb',
  fontFamily: DEFAULT_FONT,
  fontSize: 15,
  fontWeight: 600,
  bold: false,
  italic: false,
  underline: false,
  height: 46,
  width: 200,
  borderWidth: 1,
  radius: createCorners(12),
  align: 'center',
  margin: { ...createSpacing(0), top: 16 },
  ...overrides,
})

/** @returns {Styles} */
export const createDefaultStyles = () => ({
  appearance: {
    backgroundColor: '#ffffff',
    radius: createCorners(20),
    delay: 1,
    backdropColor: '#0f172a',
    backdropOpacity: 55,
  },
  questionTitle: createTypography({
    fontSize: 20,
    fontWeight: 600,
    margin: { ...createSpacing(0), bottom: 6 },
  }),
  questionSubtitle: createTypography({
    color: '#6b7280',
    margin: { ...createSpacing(0), bottom: 16 },
  }),
  optionList: {
    layout: 'radio',
    height: 44,
    bulletSpacing: 10,
    optionSpacing: 8,
    radius: createCorners(10),
  },
  selectedOption: createBoxedText({
    borderColor: '#2563eb',
    backgroundColor: '#eff5ff',
    color: '#1d4ed8',
    borderWidth: 2,
    fontWeight: 500,
  }),
  unselectedOption: createBoxedText({ color: '#374151' }),
  comment: createBoxedText({
    borderColor: '#d1d5db',
    backgroundColor: '#f9fafb',
  }),
  cta: createButtonStyle(),
  cross: {
    enabled: true,
    style: 'circle',
    customIcon: null,
    color: '#4b5563',
    fillColor: '#f3f4f6',
    strokeColor: '#e5e7eb',
    size: 28,
    margin: { ...createSpacing(0), top: 12, right: 12 },
  },
  thankYou: {
    title: createTypography({
      fontSize: 22,
      fontWeight: 700,
      align: 'center',
      margin: { ...createSpacing(0), bottom: 6 },
    }),
    subtitle: createTypography({
      color: '#6b7280',
      align: 'center',
      margin: createSpacing(0),
    }),
    image: { width: 160, height: 160, margin: { ...createSpacing(0), bottom: 16 } },
    button: createButtonStyle(),
  },
})

/* ---------- default content ---------- */

/** @returns {Content} */
export const createDefaultContent = () => {
  const q1 = createQuestion({
    title: 'How satisfied are you with the app?',
    subtitle: 'Your answer helps us improve.',
    options: [
      createOption('Very satisfied'),
      createOption('Satisfied'),
      createOption('Not satisfied'),
    ],
  })
  const q2 = createQuestion({
    title: 'What do you use the app for most?',
    subtitle: 'Pick the one that fits best.',
    options: [
      createOption('Shopping'),
      createOption('Tracking orders'),
      createOption('Browsing deals'),
      createOption('Customer support'),
    ],
  })
  const q3 = createQuestion({
    title: 'Anything else you would like to tell us?',
    subtitle: 'Optional, but we read every reply.',
    options: [createOption('I have feedback'), createOption("No, I'm all set")],
    allowComments: true,
    submitText: 'Submit',
  })
  // Demo rule: unhappy users skip straight to the feedback question.
  q1.logic = [createLogicRule(q1.options[2].id, q3.id)]

  return {
    questions: [q1, q2, q3],
    archivedQuestions: [],
    thankYou: {
      enabled: true,
      media: null,
      title: 'Thank you!',
      subtitle: 'Your feedback has been recorded.',
      ctaText: 'Done',
      redirect: { type: 'close', url: '' },
    },
  }
}

/** @returns {Campaign} A brand-new campaign with fresh ids. */
export const createDefaultCampaign = () => ({
  content: createDefaultContent(),
  styles: createDefaultStyles(),
})
