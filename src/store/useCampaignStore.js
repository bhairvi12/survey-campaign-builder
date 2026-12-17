/**
 * Central Zustand store.
 *
 *   content + styles   the campaign (persisted, undoable)
 *   past + future      undo/redo snapshots (memory only)
 *   persistError       set if localStorage is full or blocked
 *
 * Every campaign change goes through `update()`, which is the only place that
 * records history. Snapshots are cheap because updates are immutable and share
 * every untouched branch with the previous state.
 */
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import {
  createDefaultCampaign,
  createLogicRule,
  createOption,
  createQuestion,
} from '../constants/defaultState.js'
import { deepMerge, getIn, setIn } from '../utils/styleHelpers.js'
import {
  MIN_OPTIONS,
  clampQuestionCount,
  isCampaignShape,
  pruneLogic,
} from '../utils/validators.js'

export const STORAGE_KEY = 'survey-campaign-builder:v1'
const HISTORY_LIMIT = 50
/** Edits with the same key inside this window merge into one undo step (typing, dragging a slider). */
const COALESCE_MS = 700

const snapshot = (state) => ({ content: state.content, styles: state.styles })

const reportPersistError = (message) => {
  // Deferred: this can run while the store is still being created.
  queueMicrotask(() => {
    if (useCampaignStore.getState().persistError !== message) {
      useCampaignStore.setState({ persistError: message })
    }
  })
}

/** localStorage that never throws (quota exceeded, private mode, disabled storage). */
const safeStorage = {
  getItem: (name) => {
    try {
      return localStorage.getItem(name)
    } catch {
      return null
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value)
      reportPersistError(null)
    } catch (error) {
      const full = error?.name === 'QuotaExceededError'
      reportPersistError(
        full
          ? 'Browser storage is full. Use a smaller image to keep your work saved.'
          : 'Browser storage is unavailable. Changes will not survive a refresh.',
      )
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name)
    } catch {
      /* nothing to clean up */
    }
  },
}

/** Apply `fn` to one question by id. Returns null (no-op) if `fn` returns null. */
const mapQuestion = (content, questionId, fn) => {
  let touched = false
  const questions = content.questions.map((question) => {
    if (question.id !== questionId) return question
    const next = fn(question)
    if (next === null || next === question) return question
    touched = true
    return next
  })
  return touched ? { ...content, questions } : null
}

export const useCampaignStore = create(
  persist(
    (set) => {
      let lastKey = null
      let lastAt = 0

      /**
       * Run a campaign change and record it in history.
       * @param {string|null} key  same key within COALESCE_MS merges into one undo step; null never merges
       * @param {(campaign: {content: object, styles: object}) => ({content?: object, styles?: object}|null)} fn
       */
      const update = (key, fn) =>
        set((state) => {
          const next = fn({ content: state.content, styles: state.styles })
          if (!next) return state
          const content = next.content ?? state.content
          const styles = next.styles ?? state.styles
          if (content === state.content && styles === state.styles) return state

          const now = Date.now()
          const merge = key !== null && key === lastKey && now - lastAt < COALESCE_MS
          lastKey = key
          lastAt = now

          return {
            content,
            styles,
            past: merge
              ? state.past
              : [...state.past, snapshot(state)].slice(-HISTORY_LIMIT),
            future: [],
          }
        })

      const contentUpdate = (key, fn) =>
        update(key, ({ content }) => {
          const next = fn(content)
          return next ? { content: next } : null
        })

      const initial = createDefaultCampaign()

      return {
        content: initial.content,
        styles: initial.styles,
        past: [],
        future: [],
        persistError: null,

        /* ----- content: questions ----- */

        /**
         * Grow or shrink the survey. Removed questions are archived and come
         * back (with their data) if the count goes up again.
         */
        setQuestionCount: (value) => {
          const count = clampQuestionCount(value)
          if (count === null) return
          contentUpdate('question-count', (content) => {
            const { questions, archivedQuestions } = content
            if (count === questions.length) return null

            let nextQuestions
            let nextArchive
            if (count < questions.length) {
              nextQuestions = questions.slice(0, count)
              nextArchive = [...questions.slice(count), ...archivedQuestions]
            } else {
              const needed = count - questions.length
              const restored = archivedQuestions.slice(0, needed)
              const fresh = Array.from({ length: needed - restored.length }, () =>
                createQuestion(),
              )
              nextQuestions = [...questions, ...restored, ...fresh]
              nextArchive = archivedQuestions.slice(needed)
            }
            return {
              ...content,
              questions: pruneLogic(nextQuestions),
              archivedQuestions: nextArchive,
            }
          })
        },

        /** Shallow-patch one question (title, subtitle, allowComments, submitText...). */
        updateQuestion: (questionId, patch) =>
          contentUpdate(`q:${questionId}:${Object.keys(patch).join(',')}`, (content) =>
            mapQuestion(content, questionId, (question) => ({ ...question, ...patch })),
          ),

        /* ----- content: options ----- */

        addOption: (questionId) =>
          contentUpdate(null, (content) =>
            mapQuestion(content, questionId, (question) => ({
              ...question,
              options: [
                ...question.options,
                createOption(`Option ${question.options.length + 1}`),
              ],
            })),
          ),

        updateOption: (questionId, optionId, text) =>
          contentUpdate(`opt:${optionId}`, (content) =>
            mapQuestion(content, questionId, (question) => ({
              ...question,
              options: question.options.map((option) =>
                option.id === optionId ? { ...option, text } : option,
              ),
            })),
          ),

        /** Refuses to go below 2 options. Also deletes logic rules that used the option. */
        removeOption: (questionId, optionId) =>
          contentUpdate(null, (content) =>
            mapQuestion(content, questionId, (question) => {
              if (question.options.length <= MIN_OPTIONS) return null
              return {
                ...question,
                options: question.options.filter((option) => option.id !== optionId),
                logic: question.logic.filter((rule) => rule.optionId !== optionId),
              }
            }),
          ),

        /* ----- content: logic ----- */

        /** Adds a rule for the first option that has none. No-op when every option already has one. */
        addLogicRule: (questionId) =>
          contentUpdate(null, (content) =>
            mapQuestion(content, questionId, (question) => {
              const used = new Set(question.logic.map((rule) => rule.optionId))
              const free = question.options.find((option) => !used.has(option.id))
              if (!free) return null
              return { ...question, logic: [...question.logic, createLogicRule(free.id)] }
            }),
          ),

        updateLogicRule: (questionId, ruleId, patch) =>
          contentUpdate(null, (content) =>
            mapQuestion(content, questionId, (question) => ({
              ...question,
              logic: question.logic.map((rule) =>
                rule.id === ruleId ? { ...rule, ...patch } : rule,
              ),
            })),
          ),

        removeLogicRule: (questionId, ruleId) =>
          contentUpdate(null, (content) =>
            mapQuestion(content, questionId, (question) => ({
              ...question,
              logic: question.logic.filter((rule) => rule.id !== ruleId),
            })),
          ),

        /* ----- content: Thank You ----- */

        /** Shallow-patch the Thank You content, e.g. { title }, { enabled }, { media }, { redirect }. */
        updateThankYou: (patch) =>
          contentUpdate(`thank-you:${Object.keys(patch).join(',')}`, (content) => ({
            ...content,
            thankYou: { ...content.thankYou, ...patch },
          })),

        /* ----- styles ----- */

        /**
         * Set any style value by path, e.g. setStyle(['cta', 'radius', 'topLeft'], 8)
         * or a whole group, e.g. setStyle(['questionTitle'], typographyValue).
         */
        setStyle: (path, value) =>
          update(`style:${path.join('.')}`, ({ styles }) => ({
            styles: setIn(styles, path, value),
          })),

        /** Replace all styles at once (presets, import). */
        applyStyles: (styles) => update(null, () => ({ styles })),

        /* ----- whole campaign ----- */

        /** Replace everything with an already-validated campaign (JSON import). */
        loadCampaign: ({ content, styles }) => update(null, () => ({ content, styles })),

        /** Back to the default campaign. Undoable. */
        resetToDefaults: () => update(null, () => createDefaultCampaign()),

        /* ----- history ----- */

        undo: () => {
          lastKey = null
          set((state) => {
            if (state.past.length === 0) return state
            const previous = state.past[state.past.length - 1]
            return {
              ...previous,
              past: state.past.slice(0, -1),
              future: [snapshot(state), ...state.future].slice(0, HISTORY_LIMIT),
            }
          })
        },

        redo: () => {
          lastKey = null
          set((state) => {
            if (state.future.length === 0) return state
            const [next, ...rest] = state.future
            return {
              ...next,
              past: [...state.past, snapshot(state)].slice(-HISTORY_LIMIT),
              future: rest,
            }
          })
        },
      }
    },
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => safeStorage),
      // History and error flags are session-only.
      partialize: (state) => ({ content: state.content, styles: state.styles }),
      // Never trust saved data: fall back to defaults if malformed, and fill
      // fields added since it was saved.
      merge: (persisted, current) => {
        if (!isCampaignShape(persisted)) return current
        return {
          ...current,
          content: {
            archivedQuestions: [],
            ...persisted.content,
            thankYou: deepMerge(current.content.thankYou, persisted.content.thankYou),
          },
          styles: deepMerge(current.styles, persisted.styles),
        }
      },
    },
  ),
)

/* Selectors that return primitives, so they never cause extra renders. */
export const selectCanUndo = (state) => state.past.length > 0
export const selectCanRedo = (state) => state.future.length > 0
export const selectQuestionCount = (state) => state.content.questions.length

/** [value, setter] for one style path, e.g. useStyle(['cta', 'height']). */
export const useStyle = (path) => {
  const value = useCampaignStore((s) => getIn(s.styles, path))
  const setStyle = useCampaignStore((s) => s.setStyle)
  return [value, (next) => setStyle(path, next)]
}
