# Pin Button — Component API

> Source for this contract: synthesised from `01-requirements.md`. Any change here must be reflected in tests in `05-test-plan.md`.

## Import

```ts
import { PinButton } from './components/PinButton'
import type { PinButtonProps } from './components/PinButton'
```

## Props

```ts
export interface PinButtonProps {
  /**
   * Req 1 — Visibility Control.
   * `false` removes the button from the DOM entirely (no gap, no flash).
   * Default: true.
   */
  visible?: boolean

  /**
   * Req 2 — Controlled mode. When provided, the parent owns the state and
   * must update this prop in response to onPinned / onUnpinned. Click does
   * NOT mutate internal state in controlled mode.
   */
  pinned?: boolean

  /**
   * Req 2 — Uncontrolled mode initial state. Ignored when `pinned` is provided.
   * Default: false (unpinned).
   */
  defaultPinned?: boolean

  /**
   * Req 2 — Fires exactly once on the `unpinned → pinned` transition.
   * Fires for both user click and programmatic `pinned` prop change.
   */
  onPinned?: () => void

  /**
   * Req 2 — Fires exactly once on the `pinned → unpinned` transition.
   * Fires for both user click and programmatic `pinned` prop change.
   */
  onUnpinned?: () => void

  /**
   * Req 1 — Fires when `visible` flips from one value to the other.
   * Called with the new visibility.
   */
  onVisibilityChange?: (visible: boolean) => void

  /** Accessible label override. Defaults to "Pin" / "Unpin" based on state. */
  'aria-label'?: string

  /** Extra className appended to the root element. */
  className?: string
}
```

## Behaviour contract

| Scenario | Effect |
|----------|--------|
| Mount with no props | Renders, visible, unpinned. |
| Mount with `defaultPinned={true}` | Renders pinned. No event fired on mount. |
| Mount with `visible={false}` | Returns `null`. No DOM, no space. No event on mount. |
| User clicks (uncontrolled) | Toggles internal state, fires the matching transition event. |
| User clicks (controlled) | Fires the matching transition event but does NOT update internal DOM until parent re-renders with new `pinned` prop. |
| Parent flips `pinned` programmatically | Fires `onPinned` or `onUnpinned`. |
| Parent flips `visible` programmatically | Fires `onVisibilityChange(newValue)`. |
| User hovers | CSS-only style change (border, shadow, bg). No event, no state change. |
| OS toggles dark mode | Component restyles instantly via `prefers-color-scheme`. No reload, no remount. |
| User focuses + presses Enter or Space | Same as click (native `<button>` behaviour). |

## Notes

- The root element is a native `<button type="button">`. This gives keyboard support, focus ring, and `aria-pressed` for free.
- `aria-pressed` reflects the current pinned state.
- No portals, no global event listeners, no document-level side effects — the component is safe to mount anywhere.
