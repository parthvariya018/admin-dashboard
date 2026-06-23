import { useState, useEffect, useRef } from 'react'

/**
 * Returns a ref and a boolean `inView`.
 * `inView` becomes true once the element enters the viewport.
 */
export default function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    }, options)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, inView }
}
