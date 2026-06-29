'use client'

import { useEffect } from 'react'

/* Pauses the page's many infinite/decorative animations while their section is
   off-screen, so the browser only does compositing/paint work for animations you
   can actually see. Sections start "running" (no attribute); the observer marks
   them [data-offscreen] once they leave the viewport (+200px buffer) and clears
   it when they come back. CSS in style.css does the actual pausing.

   This only affects looping decorative animations — scroll-reveal transitions are
   CSS transitions (unaffected), and the 200px buffer means entrance keyframes are
   already "running" by the time they're visible. */
export default function AnimationGate() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.removeAttribute('data-offscreen')
          } else {
            entry.target.setAttribute('data-offscreen', '')
          }
        })
      },
      { rootMargin: '200px 0px 200px 0px', threshold: 0 }
    )

    document.querySelectorAll('section').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return null
}
