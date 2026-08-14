"use client"
import { useEffect } from 'react'

export default function Analytics() {
  useEffect(() => {
    const id = process.env.NEXT_PUBLIC_GA_ID

    function tryLoad() {
      try {
        const consent = localStorage.getItem('ns_analytics_consent')
        if (consent !== 'granted') return
        if (id) {
          const s = document.createElement('script')
          s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
          s.async = true
          document.head.appendChild(s)
          const inline = document.createElement('script')
          inline.innerHTML = `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config','${id}');`
          document.head.appendChild(inline)
        }
      } catch (e) {
        console.error(e)
      }
    }

    // CTA / interaction tracking via data-analytics-event attributes
    function trackClicks(e: Event) {
      const target = (e.target as HTMLElement)?.closest?.('[data-analytics-event]') as HTMLElement | null
      if (!target) return
      const eventName = target.getAttribute('data-analytics-event') || 'interaction'
      const label = target.getAttribute('data-analytics-label') || target.textContent?.trim() || ''
      try {
        const w = window as unknown as {
          gtag?: (...args: unknown[]) => void
          dataLayer?: Array<Record<string, unknown>>
        }
        if (typeof w.gtag === 'function') {
          w.gtag('event', eventName, { event_label: label })
        }
        w.dataLayer?.push({ event: eventName, event_label: label })
      } catch {
        /* ignore */
      }
    }

    tryLoad()
    document.addEventListener('click', trackClicks)
    window.addEventListener('ns-analytics-consent-granted', tryLoad)
    return () => {
      document.removeEventListener('click', trackClicks)
      window.removeEventListener('ns-analytics-consent-granted', tryLoad)
    }
  }, [])

  return null
}