import { useEffect, useState } from 'react'

/**
 * Reveals content as it scrolls into view.
 *
 * Content is visible by default, in the prerendered HTML and without
 * JavaScript. Only elements still below the fold once the page is running are
 * hidden and then faded in, so nothing on screen ever blinks out.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.12) {
  const [hidden, setHidden] = useState(false)
  const [node, setNode] = useState<T | null>(null)

  useEffect(() => {
    if (!node || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (node.getBoundingClientRect().top < window.innerHeight) return

    setHidden(true)
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHidden(false)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [node, threshold])

  return { hidden, setNode }
}
