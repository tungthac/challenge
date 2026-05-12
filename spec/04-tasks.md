# Pin Button — Task Checklist

A linear, copy-pasteable checklist mapping each step to the requirement it serves.

## Phase 1 — Project bootstrap

- [x] Scaffold Vite + React 19 + TypeScript (`npm create vite@latest challenge-app -- --template react-ts`)
- [x] Install deps: `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `vitest`, `jsdom`
- [x] Configure Vitest in `vite.config.ts` (`environment: 'jsdom'`, `setupFiles: ['./vitest.setup.ts']`)
- [x] Add scripts to `package.json`: `test`, `test:run`, `test:coverage`, `typecheck`

## Phase 2 — Spec folder

- [x] `spec/00-overview.md`
- [x] `spec/01-requirements.md` (verbatim from PDF)
- [x] `spec/02-design-tokens.md` (CSS vars + SVG paths)
- [x] `spec/03-component-api.md`
- [x] `spec/04-tasks.md` (this file)
- [x] `spec/05-test-plan.md`
- [x] `spec/assets/pinned.svg`, `spec/assets/unpinned.svg`

## Phase 3 — Component

- [ ] `src/components/PinButton/types.ts` — `PinButtonProps` interface
- [ ] `src/components/PinButton/icons.tsx` — `PinnedIcon`, `UnpinnedIcon` (currentColor fill)
- [ ] `src/components/PinButton/PinButton.module.css` — light defaults + dark overrides + hover + pinned states
- [ ] `src/components/PinButton/PinButton.tsx` — main component
  - [ ] Req 1: return `null` when `visible === false`
  - [ ] Req 1: fire `onVisibilityChange` on every `visible` change
  - [ ] Req 2: support controlled (`pinned`) AND uncontrolled (`defaultPinned`) modes
  - [ ] Req 2: fire `onPinned` / `onUnpinned` separately on each transition
  - [ ] Req 3: hover is CSS-only — no JS handler, no event
  - [ ] Req 4: dark mode triggered by `@media (prefers-color-scheme: dark)` in CSS
  - [ ] a11y: native `<button>`, `aria-pressed`, default `aria-label`
- [ ] `src/components/PinButton/index.ts` — barrel export

## Phase 4 — Playground

- [ ] `src/App.tsx`
  - [ ] Uncontrolled `<PinButton>` (default usage)
  - [ ] Controlled `<PinButton>` driven by parent state + "Force pin" / "Force unpin" buttons
  - [ ] "Toggle visible" button to demo Req 1
  - [ ] Event log panel (last 10 events) so reviewers can see `onPinned`/`onUnpinned`/`onVisibilityChange` fire
  - [ ] Page-level dark-mode demo (body bg flips with `prefers-color-scheme`)
- [ ] `src/App.module.css`
- [ ] `src/index.css` — global reset + body theme

## Phase 5 — Tests

- [ ] `src/components/PinButton/PinButton.test.tsx` covering every row in `spec/05-test-plan.md`
- [ ] All tests green (`npm run test:run`)

## Phase 6 — Verify

- [ ] `npm run typecheck` passes
- [ ] `npm run test:run` passes
- [ ] `npm run build` succeeds
- [ ] `npm run dev` — manual visual check of all 4 requirements
- [ ] Update root `README.md` with run instructions
