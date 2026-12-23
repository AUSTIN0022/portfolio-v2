'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * Inertia scrolling (Lenis) — the same feel the pages had inside v1, where
 * v1's MotionLayer provided it. Anchor links (#work, #contact) glide too.
 * Off under reduced motion; touch keeps native scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: true })
    // A glide still running when a link is clicked would carry on into the next page.
    const halt = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.('a[href^="/"]')) return
      lenis.stop() // resets the running glide; scrollTo() is a no-op this close to its target
      lenis.start()
    }
    document.addEventListener('click', halt, true)
    return () => {
      document.removeEventListener('click', halt, true)
      lenis.destroy()
    }
  }, [])
  return null
}
