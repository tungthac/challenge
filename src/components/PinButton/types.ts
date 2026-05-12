export interface PinButtonProps {
  visible?: boolean
  pinned?: boolean
  defaultPinned?: boolean
  onPinned?: () => void
  onUnpinned?: () => void
  onVisibilityChange?: (visible: boolean) => void
  'aria-label'?: string
  className?: string
}
