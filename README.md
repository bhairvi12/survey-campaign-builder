# Survey Campaign Builder

A popup/modal survey builder (think in-app survey tools). Configure a campaign in the **Content** and **Styling** tabs and watch a **live mobile preview** update instantly. No Save button.

**Live demo:** _add your Vercel/Netlify URL here_ · **Repository:** _add your GitHub URL here_

## Features

- Phone-frame preview with a mock app, dimmed backdrop, popup, configurable cross button, display delay with **Replay**, jump-to-question, and S/M/L device sizes
- Interactive preview: select options (radio or checkbox), type comments, submit, conditional redirects, Thank You page
- Dynamic question count (1-20) that keeps data of removed questions and restores it if the count goes back up
- Options add/delete (min 2, no max), additional comments toggle, conditional logic, per-question submit text
- Thank You page: toggle, media upload (PNG, JPG, JPEG, GIF, Lottie JSON), title, subtitle, CTA, redirect (URL / close / restart)
- Complete styling: appearance, typography (title, subtitle, selected, unselected, comment, Thank You), option list, CTA, cross, Thank You image and button
- Undo/redo (Ctrl+Z / Ctrl+Shift+Z), reset to defaults, autosave to localStorage, JSON import/export, 4 style presets (Light, Dark, Minimal, Playful)

## Tech stack

React 19 (JSX) · Vite · Tailwind CSS v4 · Zustand (+ persist) · lucide-react · lottie-react · ESLint · Prettier

## Setup

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
npm run lint
npm run test:store   # state logic checks
npm run test:render  # server-render smoke test
```

Deploy: import the repo in Vercel or Netlify (build `npm run build`, output `dist`).

## Folder structure

```
src/
  components/
    layout/    Header, Tabs, SplitPane
    controls/  ColorField, SliderField, ToggleField, SegmentedControl, TypographyEditor,
               BoxSpacingInput, FileUpload, Accordion, Field
    content/   IntroSection, QuestionCard, OptionsEditor, LogicEditor, ThankYouEditor, ContentTab
    styling/   AppearancePanel, TypographyPanel, OptionStylePanel, CommentStylePanel,
               CtaPanel, CrossPanel, ThankYouStylePanel, PresetsBar, fields, StylingTab
    preview/   PhoneFrame, MockAppScreen, SurveyModal, QuestionView, ThankYouView,
               CrossButton, PreviewPanel
  store/       useCampaignStore.js
  constants/   defaultState.js, fonts.js, crossStyles.js, presets.js
  utils/       styleHelpers.js, validators.js, media.js
scripts/       verify-store.mjs, smoke-render.mjs
```

## Architecture

- **One store, two halves.** `content` (what the survey says) and `styles` (how it looks) live in one Zustand store. Editors write to it; the preview only reads it, so the preview is a pure function of state.
- **Config-driven styling.** `TypographyEditor` is reused for 7 text blocks, `BoxSpacingInput` for every margin and corner radius, and `ButtonStyleEditor` for both buttons. Controls in `styling/fields.jsx` bind straight to a style path (`['cta','radius','topLeft']`).
- **History.** Every change goes through one `update()` that records a snapshot. Edits with the same key within 700 ms merge into one undo step; history is capped at 50.
- **Question count** is `questions.length`; removed questions move to `archivedQuestions`.
- **Logic** is forward-only (later question or Thank You), so loops can't happen. Deleting an option or question removes rules that used it.
- **Persistence.** Only `content` and `styles` are saved. Saved data is validated and merged over defaults. Storage errors show a banner instead of crashing.
- **Media** is stored as data URLs (object URLs don't survive reloads). Limit: 1 MB per file, to stay inside the ~5 MB localStorage quota. Lottie files are parsed and checked.

## Decisions and assumptions

- The PDF leaves the second Redirect option blank. Assumed options: **Open URL**, **Close survey**, **Restart survey**.
- Bold sets weight to 700 (weight select is disabled while Bold is on).
- Option "Alternative" layout puts the bullet on the right.
- Display delay applies on load and on Replay.
- Not done: automated browser tests, screenshots, and deployment (add after you deploy).

