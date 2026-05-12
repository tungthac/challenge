# Pin Button — Test Plan

Every requirement in `01-requirements.md` maps to at least one test. Test framework: **Vitest + @testing-library/react + @testing-library/user-event**.

**Status:** all 13 matrix tests + 3 bonus tests implemented and passing (**16 / 16**, 100% statement and branch coverage on `PinButton.tsx`). Last verified by `npm run test:coverage`.

## Traceability matrix

| Test ID | Requirement | What it verifies |
|---------|-------------|------------------|
| T-1.1   | Req 1 (Visibility) | `visible` defaults to `true` → button renders. |
| T-1.2   | Req 1 (Visibility) | `visible={false}` → root container has no children (no gap, no flash). |
| T-1.3   | Req 1 (Visibility) | Toggling `visible` true → false → true fires `onVisibilityChange` with the new value each time. |
| T-2.1   | Req 2 (Pin/Unpin)  | Default state is **unpinned** (`aria-pressed="false"`, icon has `data-pinned="false"`). |
| T-2.2   | Req 2 (Pin/Unpin)  | `defaultPinned={true}` seeds initial state to pinned. |
| T-2.3   | Req 2 (Pin/Unpin)  | Click in uncontrolled mode toggles between pinned and unpinned. |
| T-2.4   | Req 2 (Pin/Unpin)  | Click on unpinned→pinned transition fires `onPinned` exactly once, does NOT fire `onUnpinned`. |
| T-2.5   | Req 2 (Pin/Unpin)  | Click on pinned→unpinned transition fires `onUnpinned` exactly once, does NOT fire `onPinned`. |
| T-2.6   | Req 2 (Pin/Unpin)  | Controlled mode: click fires the event but DOM does not reflect new state until parent re-renders with new `pinned` prop. |
| T-2.7   | Req 2 (Pin/Unpin)  | Parent flipping `pinned` programmatically fires the matching event. |
| T-3.1   | Req 3 (Hover)      | Hovering the button does NOT fire `onPinned` or `onUnpinned` (hover is cosmetic only). |
| T-4.1   | Req 4 (Theme)      | Component renders a CSS Module class — visual theme is verified manually via the playground (jsdom cannot reliably evaluate `prefers-color-scheme`). |
| T-A1    | a11y               | Uses a native `<button>` with `aria-pressed` reflecting state; default `aria-label` flips between "Pin" and "Unpin"; pressing Enter triggers toggle. |

## Bonus tests (added during self-review)

| Test description | Why it was added |
|------------------|------------------|
| Controlled mode + responsive parent: events fire exactly once per click (no double-fire) | Guards the controlled-mode contract end-to-end: user clicks → event fires → parent flips prop → event must NOT fire a second time. |
| Custom `className` is appended to the host element | Covers the styling-customisation branch, brings branch coverage to 100%. |
| Custom `aria-label` overrides the default on both pinned and unpinned states | Validates the accessibility-customisation path the API documents. |

## What is intentionally NOT unit-tested

- **`prefers-color-scheme` CSS evaluation** — jsdom does not implement the full CSSOM media query matching against `@media (prefers-color-scheme: dark)` in a way that flips matched rules. We verify the CSS variables exist with `getComputedStyle`-friendly markup, but the actual dark switch is a manual check in `npm run dev`.
- **Pixel-perfect rendering** — left to manual review against the mockups in `spec/assets/` and the WhatsApp design images.
- **Animation timing** — we trust the `0.2s` transition strings in `PinButton.module.css` match the spec.

## Manual verification checklist (playground)

After `npm run dev`:

1. Default state: button visible, unpinned glyph (clean pin).
2. Click button: glyph swaps to strike-through pin, event log shows `pinned`.
3. Click again: glyph swaps back, event log shows `unpinned`.
4. Click "Toggle visible": button vanishes, neighbouring layout reflows with no gap; log shows `visibility: false`. Click again to restore.
5. Hover button: border darkens + shadow grows. **No new event** appears in the log.
6. Switch OS to dark mode → page + button restyle instantly. No reload needed.
7. Controlled section: clicking the button has visible effect only after "Force pin"/"Force unpin" buttons are pressed (parent owns state).
