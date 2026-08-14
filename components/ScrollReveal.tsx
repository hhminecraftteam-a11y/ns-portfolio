import React, { useEffect, useRef, useState } from 'react'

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

  const ref = useRef<HTMLDivElement | null>(null)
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

interface ScrollRevealProps {
  distance?: string
  duration?: string
  easing?: string
  style?: React.CSSProperties
  children: React.ReactNode
}

export function ScrollReveal({
  distance = '20px',
  duration = '0.6s',
  easing = 'ease-out',
  style,
  children,
}: ScrollRevealProps) {
  const { ref, visible } = useScrollAnimation({ once: true })

  const transitionStyle = visible
    ? {
        opacity: 1,
        transform: 'translateY(0)',
      }
    : {
        opacity: 0,
        transform: `translateY(${distance})`,
      }

  return (
    <div
      ref={ref}
      style={{
        ...style,
        ...transitionStyle,
        ...(visible ? {} : { transition: `opacity ${duration} ${easing}, transform ${duration} ${easing}` }),
      }}
    >
      {children}
    </div>
  )
}