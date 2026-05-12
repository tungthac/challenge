# Pin Button — Overview

## What is this?

This `spec/` folder is the **single source of truth** for the Pin Button component.

The original challenge brief was delivered as two PDFs:

- `pin.requirements.pdf` — business requirements (4 requirements + acceptance table)
- `Design.pdf` — design tokens (CSS variables, light + dark theme) + two SVG icons

To avoid forcing future readers (or AI tools) to re-OCR those PDFs, all content has been transcribed into the files below.

## Files in this folder

| File | Purpose |
|------|---------|
| `00-overview.md` | This file. |
| `01-requirements.md` | The 4 business requirements + acceptance summary, verbatim. |
| `02-design-tokens.md` | CSS variables (light + dark), transitions, both SVG path strings. |
| `03-component-api.md` | Public TypeScript interface — props, events, controlled vs uncontrolled. |
| `04-tasks.md` | Step-by-step checklist for implementation. |
| `05-test-plan.md` | Test ID → requirement traceability matrix. |
| `assets/pinned.svg` | Standalone SVG for the pinned state. |
| `assets/unpinned.svg` | Standalone SVG for the unpinned state. |

## Success criteria (high level)

- All 4 requirements pass with unit tests + manual playground verification
- Design matches `02-design-tokens.md` 1:1 (no extra colors, no extra animation)
- Component is reusable from `import { PinButton } from './components/PinButton'` — no global side effects
- Type-check, build, and tests all succeed

## How to verify (one-liner per step)

```bash
npm run typecheck   # tsc -b --noEmit, must pass
npm run test:run    # vitest, all tests green
npm run build       # vite build, must succeed
npm run dev         # open http://localhost:5173 and try the playground
```
