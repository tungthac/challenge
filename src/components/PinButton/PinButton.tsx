import { useEffect, useRef, useState } from 'react'
import type { PinButtonProps } from './types'
import { PinnedIcon, UnpinnedIcon } from './icons'
import styles from './PinButton.module.css'

export function PinButton({
  visible = true,
  pinned,
  defaultPinned = false,
  onPinned,
  onUnpinned,
  onVisibilityChange,
  'aria-label': ariaLabel,
  className,
}: PinButtonProps) {
  const isControlled = pinned !== undefined
  const [internalPinned, setInternalPinned] = useState<boolean>(defaultPinned)
  const currentPinned = isControlled ? pinned : internalPinned

  /*
   * Track the value we've already emitted events for. If currentPinned moves
   * away from this, an event still needs to fire. The click handler updates
   * this preemptively in controlled mode so the parent's prop update does not
   * re-fire the event (avoids double-firing on the click → prop-update round trip).
   */
  const lastEmittedRef = useRef<boolean>(currentPinned)
  const lastVisibleRef = useRef<boolean>(visible)

  useEffect(() => {
    if (lastEmittedRef.current !== currentPinned) {
      if (currentPinned) onPinned?.()
      else onUnpinned?.()
      lastEmittedRef.current = currentPinned
    }
  }, [currentPinned, onPinned, onUnpinned])

  useEffect(() => {
    if (lastVisibleRef.current !== visible) {
      onVisibilityChange?.(visible)
      lastVisibleRef.current = visible
    }
  }, [visible, onVisibilityChange])

  if (!visible) return null

  const handleClick = () => {
    const next = !currentPinned
    if (isControlled) {
      // Mark preemptively so the upcoming prop update from the parent
      // does NOT trigger a duplicate event via the useEffect above.
      lastEmittedRef.current = next
      if (next) onPinned?.()
      else onUnpinned?.()
    } else {
      setInternalPinned(next)
      // useEffect will emit the event once the re-render commits.
    }
  }

  const label = ariaLabel ?? (currentPinned ? 'Unpin' : 'Pin')
  const hostClass = className ? `${styles.host} ${className}` : styles.host

  return (
    <span className={hostClass}>
      <button
        type="button"
        className={styles.icon}
        data-pinned={currentPinned ? 'true' : 'false'}
        aria-pressed={currentPinned}
        aria-label={label}
        onClick={handleClick}
      >
        {currentPinned ? <PinnedIcon /> : <UnpinnedIcon />}
      </button>
    </span>
  )
}
