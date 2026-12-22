import { useEffect, useRef, type RefObject } from 'react'
import { createRenderer } from './createRenderer'

interface LensProps {
  image: RefObject<HTMLImageElement | null>
  video: RefObject<HTMLVideoElement | null>
  active: boolean
  focus: number
}

const followTime = 72
const holdTime = 400
const fadeTime = 480

export function MirrorLens({ image, video, focus, active }: LensProps) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!active) return
    const layer = ref.current!
    const surface = layer.parentElement!
    const enabled = window.matchMedia(
      '(any-pointer: fine) and (any-hover: hover) and (prefers-reduced-motion: no-preference)',
    )
    let renderer: ReturnType<typeof createRenderer> | undefined
    let frame = 0
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0
    let strength = 0
    let lastInput = 0
    let lastDraw = 0

    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
      strength = 0
      layer.hidden = true
    }

    function draw(time: number) {
      const movie = video.current
      const source = movie && movie.readyState >= 2 ? movie : image.current
      if (!renderer || !source || (source instanceof HTMLImageElement && !source.naturalWidth)) {
        stop()
        return
      }
      const elapsed = Math.max(0, time - lastDraw)
      lastDraw = time
      const ease = 1 - Math.exp(-elapsed / followTime)
      x += (targetX - x) * ease
      y += (targetY - y) * ease
      const decay = Math.max(0, (time - lastInput - holdTime) / fadeTime)
      if (decay >= 1) {
        stop()
        return
      }
      const targetStrength = 1 - decay * decay * (3 - 2 * decay)
      strength += (targetStrength - strength) * ease
      const width = surface.clientWidth
      const height = surface.clientHeight
      const diameter =
        Math.round(Math.min(720, Math.max(320, Math.min(width, height) * 0.68)) / 8) * 8
      const centerX = Math.round(x)
      const centerY = Math.round(y)
      layer.style.transform = `translate3d(${centerX - diameter / 2}px, ${centerY - diameter / 2}px, 0)`
      renderer.render({
        source,
        x: centerX,
        y: centerY,
        width,
        height,
        diameter,
        focus,
        strength,
      })
      layer.style.opacity = String(Math.min(1, strength * 4))
      layer.hidden = false
      frame = requestAnimationFrame(draw)
    }

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== 'mouse') return
      if (event.target instanceof Element && event.target.closest('header,footer,dialog,nav'))
        return
      if (renderer === undefined) renderer = createRenderer(layer)
      if (!renderer) return
      targetX = event.clientX
      targetY = event.clientY
      lastInput = performance.now()
      if (!frame) {
        x = targetX
        y = targetY
        lastDraw = lastInput
        frame = requestAnimationFrame(draw)
      }
    }

    const controller = new AbortController()
    const options = { signal: controller.signal }
    window.addEventListener('pointermove', move, options)
    window.addEventListener('blur', stop, options)
    window.addEventListener('resize', stop, options)
    document.documentElement.addEventListener('pointerleave', stop, options)
    enabled.addEventListener('change', stop, options)
    return () => {
      controller.abort()
      stop()
      renderer?.dispose()
    }
  }, [image, video, focus, active])

  return (
    <canvas
      hidden
      ref={ref}
      data-lens={active ? '' : undefined}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 max-w-none"
    />
  )
}
