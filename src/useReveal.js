import { useEffect, useRef } from 'react'

/**
 * Scroll-reveal hook inspired by NK Studio: elements start slightly below
 * their resting position and rise+fade in the first time they enter the
 * viewport. Resolves once (the `.is-revealed` class stays), so content that
 * is already visible never animates again, and it respects reduced motion.
 *
 * Returns a ref to attach to the element you want to reveal.
 */
export default function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      el.classList.add('is-revealed')
      return
    }

    // IntersectionObserver is widely supported; guard anyway.
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-revealed')
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [])

  return ref
}