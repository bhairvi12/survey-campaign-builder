import { LOGIC_THANK_YOU } from '../constants/defaultState.js'

export const MIN_QUESTIONS = 1
export const MAX_QUESTIONS = 20
export const MIN_OPTIONS = 2

/**
 * Turn raw input into a valid question count, or null if it is not a number.
 * @param {unknown} value
 * @returns {number|null}
 */
export const clampQuestionCount = (value) => {
  const number = Math.trunc(Number(value))
  if (!Number.isFinite(number) || value === '' || value === null) return null
  return Math.min(MAX_QUESTIONS, Math.max(MIN_QUESTIONS, number))
}

/**
 * True when removing this question would throw away something the user typed.
 * Used to decide whether to ask for confirmation.
 * @param {import('../constants/defaultState.js').Question} question
 */
export const questionHasData = (question) =>
  question.subtitle.trim() !== '' ||
  question.logic.length > 0 ||
  question.allowComments ||
  question.title.trim() !== 'New question' ||
  question.options.some((option) => !/^Option \d+$/.test(option.text.trim()))

/**
 * Drop logic rules that can no longer work: the option was deleted, the
 * target question is gone, or the target is not a later question.
 * Returns the same array when nothing changed so subscribers do not re-render.
 * @param {import('../constants/defaultState.js').Question[]} questions
 */
export const pruneLogic = (questions) => {
  const indexById = new Map(questions.map((question, index) => [question.id, index]))
  let changed = false

  const result = questions.map((question, index) => {
    const optionIds = new Set(question.options.map((option) => option.id))
    const logic = question.logic.filter((rule) => {
      if (!optionIds.has(rule.optionId)) return false
      if (rule.targetId === LOGIC_THANK_YOU) return true
      const targetIndex = indexById.get(rule.targetId)
      return targetIndex !== undefined && targetIndex > index
    })
    if (logic.length === question.logic.length) return question
    changed = true
    return { ...question, logic }
  })

  return changed ? result : questions
}

const isObject = (value) => value !== null && typeof value === 'object'

/**
 * Structural check for data loaded from localStorage (and, later, JSON import).
 * It rejects anything the app could crash on; missing optional fields are
 * filled from defaults by the store.
 * @param {unknown} value
 */
export const isCampaignShape = (value) => {
  if (!isObject(value) || !isObject(value.content) || !isObject(value.styles))
    return false
  const { questions, thankYou } = value.content
  if (!Array.isArray(questions) || questions.length < MIN_QUESTIONS) return false
  if (questions.length > MAX_QUESTIONS || !isObject(thankYou)) return false
  return questions.every(
    (question) =>
      isObject(question) &&
      typeof question.id === 'string' &&
      typeof question.title === 'string' &&
      Array.isArray(question.options) &&
      question.options.length >= MIN_OPTIONS &&
      question.options.every(
        (option) => isObject(option) && typeof option.id === 'string',
      ) &&
      Array.isArray(question.logic),
  )
}

export const isHttpUrl = (value) => /^https?:\/\/\S+\.\S+/i.test(value)
