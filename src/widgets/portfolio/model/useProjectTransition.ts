import { useLayoutEffect, useRef, useState } from 'react'
import { animate } from 'motion/mini'
import type { Project } from '@/entities/project'

interface Scene {
  current: Project
  previous: Project | null
}

const atRest = 'translateX(0)'
const outside = { left: 'translateX(-56vw)', right: 'translateX(56vw)' }

function transition(outgoing: HTMLElement, incoming: HTMLElement) {
  const media = incoming.querySelector<HTMLElement>('[data-media]')!
  const animations = [
    animate(media, { opacity: [0, 1] }, { duration: 0.88, ease: [0.35, 0, 0.26, 1] }),
  ]

  for (const side of ['left', 'right'] as const) {
    const selector = `[data-side="${side}"]`
    const departing = outgoing.querySelectorAll<HTMLElement>(selector)
    const arriving = incoming.querySelectorAll<HTMLElement>(selector)
    animations.push(
      animate(
        departing,
        { transform: [atRest, outside[side]], opacity: [1, 0] },
        {
          duration: 0.46,
          ease: [0.54, 0, 0.78, 0.52],
        },
      ),
      animate(
        arriving,
        { transform: [outside[side], atRest] },
        {
          delay: 0.38,
          duration: 0.76,
          ease: [0.16, 0.8, 0.22, 1],
        },
      ),
      animate(
        arriving,
        { opacity: [0, 1] },
        {
          delay: 0.38,
          duration: 0.48,
          ease: 'easeOut',
        },
      ),
    )
  }
  return animations
}

export function useProjectTransition(requested: Project, isList: boolean) {
  const stage = useRef<HTMLDivElement>(null)
  const [scene, setScene] = useState<Scene>({ current: requested, previous: null })
  const { current, previous } = scene

  // During a dissolve, keep both exposures intact. Fast input updates only the next destination.
  if (isList && (previous || requested !== current)) {
    setScene({ current: requested, previous: null })
  } else if (!previous && requested !== current) {
    setScene({ current: requested, previous: current })
  }

  useLayoutEffect(() => {
    const root = stage.current
    if (!previous || !root) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const outgoing = root.querySelector<HTMLElement>('[data-outgoing=true]')!
    const incoming = root.querySelector<HTMLElement>('[aria-hidden=false]')!
    let cancelled = false
    const animations = reduced.matches ? [] : transition(outgoing, incoming)

    function finish() {
      if (!cancelled) setScene({ current, previous: null })
    }

    void Promise.all(animations.map((animation) => animation.finished)).then(finish)
    reduced.addEventListener('change', finish)
    return () => {
      cancelled = true
      reduced.removeEventListener('change', finish)
      animations.forEach((animation) => animation.cancel())
      for (const layer of [incoming, outgoing]) {
        layer.querySelectorAll<HTMLElement>('[data-media], [data-side]').forEach((part) => {
          part.style.removeProperty('opacity')
          part.style.removeProperty('transform')
        })
      }
    }
  }, [current, previous])

  return { stage, current, previous }
}
