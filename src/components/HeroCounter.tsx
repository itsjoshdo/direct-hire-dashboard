'use client'

import { memo, useEffect, useRef } from 'react'

const MIN = 10
const MAX = 99

// Flip cadence is locked to the hero's cycling "Auto Applied" toast (5000ms in
// Hero.tsx) so the count and the toast advance together as one heartbeat — offset
// by OFFSET_MS so the flip lands just after each toast swap, not on top of it.
const TICK_MS = 5000
const OFFSET_MS = 500

const DUR = 620 // ms — snappy half-turn reveal + spring settle
const LIFT = 14 // px the card floats up at the peak of the flip

// Memoized + propless so parent re-renders (e.g. the hero's cycling toast) never
// reconcile over the DOM nodes this component drives imperatively.
function HeroCounter() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const shadowRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const frontRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const card = cardRef.current
    const shadow = shadowRef.current
    const front = frontRef.current
    const back = backRef.current
    const wrap = wrapRef.current
    if (!card || !shadow || !front || !back || !wrap) return

    const numOf = (face: HTMLElement) => face.querySelector('.hero-flip-num') as HTMLElement
    const shadeOf = (face: HTMLElement) => face.querySelector('.hero-flip-shade') as HTMLElement

    // Build the card's thickness from rounded-rect slices stacked through Z, so
    // the rounded corners are preserved on every side of the block.
    const styles = getComputedStyle(wrap)
    const depth = parseFloat(styles.getPropertyValue('--depth')) || 28
    const half = depth / 2
    const step = 0.8 // px between slices — small enough to look solid
    const layers: HTMLDivElement[] = []
    const frag = document.createDocumentFragment()
    // keep slices just inside the numbered faces (at ±half) to avoid z-fighting
    for (let z = -half + 0.5; z <= half - 0.5; z += step) {
      const layer = document.createElement('div')
      layer.className = 'hero-flip-layer'
      layer.style.transform = `translateZ(${z}px)`
      layers.push(layer)
      frag.appendChild(layer)
    }
    // insert behind the two numbered faces (which sit at exactly ±half)
    card.insertBefore(frag, front)

    let value = MIN
    let rotation = 0 // accumulated rotateX (deg)
    let running: Animation[] = []

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function change(step: number) {
      value += step
      while (value > MAX) value -= MAX - MIN + 1

      // The hidden face becomes visible after a 180° flip. Figure out which face
      // is rotating away (outgoing) and which is rotating in (incoming), and write
      // the new value onto the incoming one before we start.
      const showingFront = ((((rotation / 180) % 2) + 2) % 2) === 0
      const incoming = showingFront ? back! : front!
      const outgoing = showingFront ? front! : back!
      numOf(incoming).textContent = String(value)

      const dir = 1 // auto-increment only ever moves up
      const from = rotation
      const to = rotation + dir * 180
      rotation = to

      if (reduceMotion) {
        card!.style.transform = `rotateX(${to}deg)`
        shadeOf(incoming).style.opacity = '0'
        shadeOf(outgoing).style.opacity = '0'
        return
      }

      // cancel anything mid-flight so the sequence stays in sync
      running.forEach((a) => a.cancel())
      running = []

      // rotateX reaches edge-on (90°) right at the midpoint, so the half-turn
      // reveal occupies the first half of the timeline; the rest is a small
      // overshoot + settle. translateY adds the float.
      const cardAnim = card!.animate(
        [
          { transform: `rotateX(${from}deg) translateY(0)`, easing: 'cubic-bezier(0.5, 0, 0.7, 0.4)' },
          { transform: `rotateX(${from + dir * 90}deg) translateY(-${LIFT}px)`, offset: 0.5, easing: 'cubic-bezier(0.3, 0.6, 0.3, 1)' },
          { transform: `rotateX(${to + dir * 10}deg) translateY(3px)`, offset: 0.78, easing: 'ease-out' },
          { transform: `rotateX(${to - dir * 4}deg) translateY(-3px)`, offset: 0.9, easing: 'ease-in-out' },
          { transform: `rotateX(${to}deg) translateY(0)` },
        ],
        { duration: DUR, fill: 'forwards' },
      )
      cardAnim.onfinish = () => {
        card!.style.transform = `rotateX(${to}deg)`
        cardAnim.cancel()
      }

      // Lighting: the outgoing face dims into shadow as it edges away; the incoming
      // face emerges dark at the midpoint and brightens as it turns to face you.
      const outShade = shadeOf(outgoing).animate(
        [{ opacity: 0 }, { opacity: 0.7, offset: 0.5 }, { opacity: 0.7 }],
        { duration: DUR, fill: 'forwards', easing: 'ease-in' },
      )
      const inShade = shadeOf(incoming).animate(
        [
          { opacity: 0.85, offset: 0 },
          { opacity: 0.85, offset: 0.5 },
          { opacity: 0, offset: 0.84 },
          { opacity: 0 },
        ],
        { duration: DUR, fill: 'forwards', easing: 'ease-out' },
      )
      inShade.onfinish = () => {
        shadeOf(incoming).style.opacity = '0'
        shadeOf(outgoing).style.opacity = '0'
        inShade.cancel()
        outShade.cancel()
      }

      // ground shadow spreads + fades while the card is airborne, then snaps
      // tight as it lands.
      const shadowAnim = shadow!.animate(
        [
          { transform: 'translateX(-50%) scale(1)', opacity: 0.32 },
          { transform: 'translateX(-50%) scale(1.16)', opacity: 0.18, offset: 0.5 },
          { transform: 'translateX(-50%) scale(0.94)', opacity: 0.4, offset: 0.78 },
          { transform: 'translateX(-50%) scale(1)', opacity: 0.32 },
        ],
        { duration: DUR, easing: 'ease-in-out' },
      )

      running = [cardAnim, outShade, inShade, shadowAnim]
    }

    // Increment by exactly 1 per flip, in lockstep with the toast (TICK_MS) but
    // started OFFSET_MS late so each flip lands just after the toast swap.
    let interval: ReturnType<typeof setInterval> | undefined
    const offset = setTimeout(() => {
      change(1)
      interval = setInterval(() => change(1), TICK_MS)
    }, OFFSET_MS)

    return () => {
      clearTimeout(offset)
      clearInterval(interval)
      running.forEach((a) => a.cancel())
      layers.forEach((l) => l.remove())
    }
  }, [])

  return (
    <div className="hero-flip-wrap" ref={wrapRef}>
      <div className="hero-flip-shadow" ref={shadowRef} />
      <div className="hero-flip-card" ref={cardRef}>
        <div className="hero-flip-face hero-flip-front" ref={frontRef}>
          <span className="hero-flip-stack">
            <span className="hero-flip-value">
              <span className="hero-flip-num">{MIN}</span>
              <span className="hero-flip-plus" aria-hidden="true">+</span>
            </span>
            <span className="hero-flip-label">applications</span>
          </span>
          <i className="hero-flip-shade" />
        </div>
        <div className="hero-flip-face hero-flip-back" ref={backRef}>
          <span className="hero-flip-stack">
            <span className="hero-flip-value">
              <span className="hero-flip-num">{MIN}</span>
              <span className="hero-flip-plus" aria-hidden="true">+</span>
            </span>
            <span className="hero-flip-label">applications</span>
          </span>
          <i className="hero-flip-shade" />
        </div>
      </div>
    </div>
  )
}

export default memo(HeroCounter)
