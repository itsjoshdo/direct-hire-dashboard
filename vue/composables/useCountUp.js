import { ref, watch, onUnmounted } from 'vue'

/*
 * Counts from 0 → target with an ease-out curve, restarting each time the
 * panel becomes active (and resetting to 0 while it's hidden).
 *
 * `active` may be a ref, a computed, or a getter `() => boolean` — anything
 * `watch` accepts — so callers can pass a derived condition
 * (e.g. () => props.active && phase.value === 'tailor').
 */
export function useCountUp(target, active, duration = 1500) {
  const value = ref(0)
  let raf = 0

  watch(
    active,
    (isActive) => {
      cancelAnimationFrame(raf)
      if (!isActive) {
        value.value = 0
        return
      }
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - t, 3)
        value.value = Math.round(eased * target)
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    },
    { immediate: true }
  )

  onUnmounted(() => cancelAnimationFrame(raf))

  return value
}
