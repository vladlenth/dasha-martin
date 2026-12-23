import { useEffect, useRef, type TouchEvent } from 'react'

type Direction = -1 | 1
type SwipeStart = { x: number; y: number }

export function useSlideNavigation(
  active: boolean,
  step: (direction: Direction) => void,
  interceptWheel = false,
) {
  const swipe = useRef<SwipeStart | null>(null)

  useEffect(() => {
    if (!active) return
    let distance = 0
    let lastInput = 0
    let locked = false

    function wheel(event: WheelEvent) {
      if (event.ctrlKey || event.metaKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
      if (interceptWheel && event.cancelable) event.preventDefault()
      const now = performance.now()
      // Keep the inertial tail of a trackpad swipe on the same project.
      if (now - lastInput > 160 || distance * event.deltaY < 0) {
        distance = 0
        locked = false
      }
      lastInput = now
      if (locked) return
      const scale = event.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? 1 : 40
      distance += event.deltaY * scale
      if (Math.abs(distance) < 32) return
      locked = true
      step(distance > 0 ? 1 : -1)
    }

    function keyDown(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return
      if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(event.key)) {
        event.preventDefault()
        step(1)
      }
      if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key)) {
        event.preventDefault()
        step(-1)
      }
    }

    window.addEventListener('wheel', wheel, { passive: !interceptWheel })
    window.addEventListener('keydown', keyDown)
    return () => {
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('keydown', keyDown)
    }
  }, [active, step, interceptWheel])

  function onTouchStart(event: TouchEvent) {
    const point = event.touches[0]
    swipe.current =
      active && point && event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null
  }

  function onTouchEnd(event: TouchEvent) {
    const start = swipe.current
    swipe.current = null
    const end = event.changedTouches[0]
    if (!active || !start || !end) return
    const dx = start.x - end.clientX
    const dy = start.y - end.clientY
    if (Math.abs(dy) >= 48 && Math.abs(dy) > Math.abs(dx)) {
      if (event.cancelable) event.preventDefault()
      step(dy > 0 ? 1 : -1)
    }
  }

  return {
    onTouchStart,
    onTouchEnd,
    onTouchCancel: () => {
      swipe.current = null
    },
  }
}
