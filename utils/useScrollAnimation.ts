import { useEffect, useRef, useState } from 'react'

export function useScrollAnimation(
  options: {
    threshold?: number
    root?: Element | null
    rootMargin?: string
    once?: boolean
  } = {}
) {
  const {
    threshold = 0.2,
    root = null,
    rootMargin = '0px 0px -50px 0px',
    once = true,
  } = options

  const ref = useRef<(HTMLElement | null)>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            if (once) {
              observer.disconnect()
            }
          }
        })
      },
      {
        root,
        rootMargin,
        threshold,
      }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [threshold, root, rootMargin, once])

  return { ref, visible }
}