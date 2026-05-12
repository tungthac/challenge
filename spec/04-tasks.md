# Pin Button — Task Checklist

A linear, copy-pasteable checklist mapping each step to the requirement it serves.

> Status as of the latest verification run: **all phases complete**. See bottom of file for the verification log.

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

- [x] `src/components/PinButton/types.ts` — `PinButtonProps` interface
- [x] `src/components/PinButton/icons.tsx` — `PinnedIcon`, `UnpinnedIcon` (currentColor fill)
- [x] `src/components/PinButton/PinButton.module.css` — light defaults + dark overrides + hover + pinned states
- [x] `src/components/PinButton/PinButton.tsx` — main component
  - [x] Req 1: return `null` when `visible === false`
  - [x] Req 1: fire `onVisibilityChange` on every `visible` change
  - [x] Req 2: support controlled (`pinned`) AND uncontrolled (`defaultPinned`) modes
  - [x] Req 2: fire `onPinned` / `onUnpinned` separately on each transition
  - [x] Req 3: hover is CSS-only — no JS handler, no event
  - [x] Req 4: dark mode triggered by `@media (prefers-color-scheme: dark)` in CSS
  - [x] a11y: native `<button>`, `aria-pressed`, default `aria-label`
- [x] `src/components/PinButton/index.ts` — barrel export

## Phase 4 — Playground

- [x] `src/App.tsx`
  - [x] Uncontrolled `<PinButton>` (default usage)
  - [x] Controlled `<PinButton>` driven by parent state + "Force pin" / "Force unpin" buttons
  - [x] "Toggle visible" button to demo Req 1
  - [x] Event log panel (last 20 entries) so reviewers can see `onPinned`/`onUnpinned`/`onVisibilityChange` fire
  - [x] Page-level dark-mode demo (body bg flips with `prefers-color-scheme`)
- [x] `src/App.module.css`
- [x] `src/index.css` — global reset + body theme

## Phase 5 — Tests

- [x] `src/components/PinButton/PinButton.test.tsx` covering every row in `spec/05-test-plan.md`
- [x] All tests green (`npm run test:run`) — **16 / 16 passing**, 100% statement and branch coverage on `PinButton.tsx`

## Phase 6 — Verify

- [x] `npm run typecheck` passes
- [x] `npm run test:run` passes
- [x] `npm run build` succeeds
- [x] `npm run dev` — manual visual check of all 4 requirements (also available as a deployed playground at <https://challenge-app-rosy.vercel.app/>)
- [x] Update root `README.md` with run instructions and the live demo link

---

## Verification log

Last automated sweep result:

```
Phase 3 files                  : 5 / 5 present
Phase 3 behaviour checks       : 8 / 8 present in code
Phase 4 playground files       : 3 / 3 present
Phase 4 playground features    : Force pin/unpin, Toggle visible, Event log all wired
Phase 5 tests                  : T-1.1 .. T-A1 (13 / 13 test IDs) implemented + 3 bonus tests = 16 total
Phase 6 verification           : typecheck OK, build OK, 16 / 16 tests OK, README has live demo
```

If anything regresses, re-run the sweep:

```bash
npm run typecheck && npm run test:run && npm run build
```
