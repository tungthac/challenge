# challenge-app

Reusable React components built for the **Vibe Coding Challenge** series.
Currently ships:

- **`PinButton`** — Challenge #1. Pin / unpin toggle with visibility control, hover feedback, and auto light/dark theme.

## Live demo

**[https://challenge-app-rosy.vercel.app/](https://challenge-app-rosy.vercel.app/)**

The link above is a deployed playground. Click the pin button to toggle its state, use the side panels to test visibility and programmatic (controlled) state changes, watch the event log, and switch your OS theme to see automatic dark mode in action.

The `spec/` folder is the **source of truth** — read it before touching code.

## Stack

- Vite 8 + React 19 + TypeScript
- Vitest + @testing-library/react for unit tests
- CSS Modules + native `prefers-color-scheme` for theming (no Tailwind, no CSS-in-JS runtime)

## Scripts

```bash
npm install              # one-time
npm run dev              # playground at http://localhost:5173
npm run test             # vitest watch mode
npm run test:run         # vitest single run (used in CI / pre-commit)
npm run test:coverage    # vitest with v8 coverage
npm run typecheck        # tsc -b --noEmit
npm run build            # production build into dist/
```

## Project layout

```
challenge-app/
├── spec/                            ← single source of truth
│   ├── 00-overview.md
│   ├── 01-requirements.md
│   ├── 02-design-tokens.md
│   ├── 03-component-api.md
│   ├── 04-tasks.md
│   ├── 05-test-plan.md
│   └── assets/
│       ├── pinned.svg
│       └── unpinned.svg
├── src/
│   ├── components/
│   │   └── PinButton/
│   │       ├── PinButton.tsx
│   │       ├── PinButton.module.css
│   │       ├── PinButton.test.tsx   ← 16 tests, all map to spec/05-test-plan.md
│   │       ├── icons.tsx
│   │       ├── types.ts
│   │       └── index.ts             ← public entry point
│   ├── App.tsx                      ← interactive playground
│   ├── App.module.css
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig*.json
├── vite.config.ts                   ← Vite + Vitest config
└── vitest.setup.ts                  ← @testing-library/jest-dom matchers
```

## Using PinButton

```tsx
import { PinButton } from './components/PinButton'

// Uncontrolled (recommended for most cases)
<PinButton
  defaultPinned={false}
  onPinned={() => console.log('pinned')}
  onUnpinned={() => console.log('unpinned')}
/>

// Controlled (e.g. restoring a saved layout)
<PinButton
  pinned={savedPinnedState}
  onPinned={() => setSavedPinnedState(true)}
  onUnpinned={() => setSavedPinnedState(false)}
/>

// Conditional visibility (Req 1)
<PinButton
  visible={!isLoading}
  onVisibilityChange={v => console.log('visibility:', v)}
/>
```

Full API contract: [spec/03-component-api.md](spec/03-component-api.md).

## Verifying the 4 requirements

Run `npm run dev` and open the playground. The "Verify all 4 requirements" panel walks through each one. For a full mapping of tests to requirements, see [spec/05-test-plan.md](spec/05-test-plan.md).
