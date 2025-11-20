// src/hooks/useLazyLoadImage.jsx
import { useEffect, useState } from "react"

/**
 * useLazyLoadImage(imgRef, src)
 * - returns `src` when the element referenced by imgRef enters viewport (with rootMargin)
 * - returns null before that (so consumers can show skeleton)
 * - safe fallback: if IntersectionObserver missing -> loads immediately
 */
export default function useLazyLoadImage(imgRef, src, options = { rootMargin: "200px" }) {
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    if (!imgRef || !imgRef.current) return
    if (!src) return

    if (!("IntersectionObserver" in window)) {
      // load immediately if IO not available (SSR or old browsers)
      setShouldLoad(true)
      return
    }

    let observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setShouldLoad(true)
            if (observer) {
              observer.disconnect()
              observer = null
            }
          }
        })
      },
      options,
    )

    observer.observe(imgRef.current)

    return () => {
      if (observer) observer.disconnect()
    }
  }, [imgRef, src, JSON.stringify(options)])

  return shouldLoad ? src : null
}
