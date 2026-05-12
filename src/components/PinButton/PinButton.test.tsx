import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { PinButton } from './PinButton'

describe('PinButton — Req 1: Visibility Control', () => {
  it('T-1.1: visible defaults to true and renders the button', () => {
    render(<PinButton />)
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('T-1.2: visible={false} removes the button from the DOM (no gap)', () => {
    const { container } = render(<PinButton visible={false} />)
    expect(container.firstChild).toBeNull()
  })

  it('T-1.3: toggling visible fires onVisibilityChange with the new value', () => {
    const onVisibilityChange = vi.fn()
    const { rerender } = render(
      <PinButton visible={true} onVisibilityChange={onVisibilityChange} />,
    )
    expect(onVisibilityChange).not.toHaveBeenCalled()

    rerender(<PinButton visible={false} onVisibilityChange={onVisibilityChange} />)
    expect(onVisibilityChange).toHaveBeenLastCalledWith(false)

    rerender(<PinButton visible={true} onVisibilityChange={onVisibilityChange} />)
    expect(onVisibilityChange).toHaveBeenLastCalledWith(true)
    expect(onVisibilityChange).toHaveBeenCalledTimes(2)
  })
})

describe('PinButton — Req 2: Pin and Unpin', () => {
  it('T-2.1: default state is unpinned', () => {
    render(<PinButton />)
    const btn = screen.getByRole('button')
    expect(btn).toHaveAttribute('data-pinned', 'false')
    expect(btn).toHaveAttribute('aria-pressed', 'false')
  })

  it('T-2.2: defaultPinned={true} seeds initial state to pinned', () => {
    render(<PinButton defaultPinned />)
    const btn = screen.getByRole('button')
    expect(btn).toHaveAttribute('data-pinned', 'true')
    expect(btn).toHaveAttribute('aria-pressed', 'true')
  })

  it('T-2.3: click in uncontrolled mode toggles state', async () => {
    const user = userEvent.setup()
    render(<PinButton />)
    const btn = screen.getByRole('button')

    await user.click(btn)
    expect(btn).toHaveAttribute('data-pinned', 'true')

    await user.click(btn)
    expect(btn).toHaveAttribute('data-pinned', 'false')
  })

  it('T-2.4: unpinned → pinned click fires onPinned exactly once', async () => {
    const user = userEvent.setup()
    const onPinned = vi.fn()
    const onUnpinned = vi.fn()
    render(<PinButton onPinned={onPinned} onUnpinned={onUnpinned} />)

    await user.click(screen.getByRole('button'))

    expect(onPinned).toHaveBeenCalledTimes(1)
    expect(onUnpinned).not.toHaveBeenCalled()
  })

  it('T-2.5: pinned → unpinned click fires onUnpinned exactly once', async () => {
    const user = userEvent.setup()
    const onPinned = vi.fn()
    const onUnpinned = vi.fn()
    render(
      <PinButton defaultPinned onPinned={onPinned} onUnpinned={onUnpinned} />,
    )

    await user.click(screen.getByRole('button'))

    expect(onUnpinned).toHaveBeenCalledTimes(1)
    expect(onPinned).not.toHaveBeenCalled()
  })

  it('T-2.6: controlled mode click fires event but DOM does NOT update without parent re-render', async () => {
    const user = userEvent.setup()
    const onPinned = vi.fn()
    render(<PinButton pinned={false} onPinned={onPinned} />)
    const btn = screen.getByRole('button')

    await user.click(btn)

    expect(onPinned).toHaveBeenCalledTimes(1)
    expect(btn).toHaveAttribute('data-pinned', 'false') // parent didn't update prop
  })

  it('T-2.7: parent flipping pinned prop programmatically fires the matching event', () => {
    const onPinned = vi.fn()
    const onUnpinned = vi.fn()
    const { rerender } = render(
      <PinButton pinned={false} onPinned={onPinned} onUnpinned={onUnpinned} />,
    )

    rerender(
      <PinButton pinned={true} onPinned={onPinned} onUnpinned={onUnpinned} />,
    )
    expect(onPinned).toHaveBeenCalledTimes(1)
    expect(onUnpinned).not.toHaveBeenCalled()

    rerender(
      <PinButton pinned={false} onPinned={onPinned} onUnpinned={onUnpinned} />,
    )
    expect(onUnpinned).toHaveBeenCalledTimes(1)
  })

  it('controlled mode with responsive parent: events fire exactly once per click (no double-fire)', async () => {
    const user = userEvent.setup()
    const onPinned = vi.fn()
    const onUnpinned = vi.fn()

    function Wrapper() {
      const [pinned, setPinned] = useState(false)
      return (
        <PinButton
          pinned={pinned}
          onPinned={() => {
            onPinned()
            setPinned(true)
          }}
          onUnpinned={() => {
            onUnpinned()
            setPinned(false)
          }}
        />
      )
    }

    render(<Wrapper />)
    const btn = screen.getByRole('button')

    await user.click(btn)
    expect(onPinned).toHaveBeenCalledTimes(1)
    expect(btn).toHaveAttribute('data-pinned', 'true')

    await user.click(btn)
    expect(onUnpinned).toHaveBeenCalledTimes(1)
    expect(btn).toHaveAttribute('data-pinned', 'false')
  })
})

describe('PinButton — Req 3: Hover Responsiveness', () => {
  it('T-3.1: hovering does NOT fire onPinned or onUnpinned', async () => {
    const user = userEvent.setup()
    const onPinned = vi.fn()
    const onUnpinned = vi.fn()
    render(<PinButton onPinned={onPinned} onUnpinned={onUnpinned} />)

    await user.hover(screen.getByRole('button'))
    await user.unhover(screen.getByRole('button'))

    expect(onPinned).not.toHaveBeenCalled()
    expect(onUnpinned).not.toHaveBeenCalled()
  })
})

describe('PinButton — Req 4: Theme Compatibility', () => {
  it('T-4.1: applies the CSS Module host class for theme overrides to take effect', () => {
    const { container } = render(<PinButton />)
    const host = container.firstChild as HTMLElement
    expect(host.className).toMatch(/host/)
  })
})

describe('PinButton — Customisation hooks', () => {
  it('appends a custom className to the host element', () => {
    const { container } = render(<PinButton className="my-extra-class" />)
    const host = container.firstChild as HTMLElement
    expect(host.className).toMatch(/host/)
    expect(host.className).toMatch(/my-extra-class/)
  })

  it('honours a custom aria-label override on both states', () => {
    const { rerender } = render(<PinButton aria-label="Stick this card" />)
    expect(screen.getByRole('button')).toHaveAccessibleName('Stick this card')

    rerender(<PinButton defaultPinned aria-label="Stick this card" />)
    expect(screen.getByRole('button')).toHaveAccessibleName('Stick this card')
  })
})

describe('PinButton — Accessibility', () => {
  it('T-A1: uses a native button with aria-pressed and keyboard support', async () => {
    const user = userEvent.setup()
    const onPinned = vi.fn()
    render(<PinButton onPinned={onPinned} />)
    const btn = screen.getByRole('button')

    expect(btn.tagName).toBe('BUTTON')
    expect(btn).toHaveAttribute('aria-pressed', 'false')
    expect(btn).toHaveAccessibleName('Pin')

    btn.focus()
    await user.keyboard('{Enter}')

    expect(onPinned).toHaveBeenCalledTimes(1)
    expect(btn).toHaveAttribute('aria-pressed', 'true')
    expect(btn).toHaveAccessibleName('Unpin')
  })
})
