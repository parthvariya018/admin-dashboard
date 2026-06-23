import { useState, useEffect, useRef } from 'react'

/**
 * Animates a number from 0 to `end` over `duration` ms using easeOutQuart.
 * Only starts when the element is visible in viewport.
 */
export default function useCountUp(end, duration = 1400, prefix = '') {
  const [value, setValue] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || started.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return
        started.current = true
        observer.disconnect()

        const startTime = performance.now()
        const numeric = typeof end === 'number' ? end : parseFloat(String(end).replace(/[^0-9.]/g, ''))

        const tick = (now) => {
          const elapsed = now - startTime
          const progress = Math.min(elapsed / duration, 1)
          // easeOutQuart
          const eased = 1 - Math.pow(1 - progress, 4)
          setValue(Math.floor(eased * numeric))
          if (progress < 1) requestAnimationFrame(tick)
          else setValue(numeric)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration])

  return { ref, value }
}
