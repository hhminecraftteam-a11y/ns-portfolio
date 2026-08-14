"use client"
import React, { useEffect, useRef } from 'react'

export default function Modal({ open, onClose, title, children }: { open: boolean, onClose: () => void, title?: string, children: React.ReactNode }) {
  const panelRef = useRef<HTMLDivElement | null>(null)
  const restoreRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (open) {
      restoreRef.current = document.activeElement as HTMLElement
      document.body.style.overflow = 'hidden'
      const focusable = panelRef.current?.querySelector<HTMLElement>('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])')
      focusable?.focus()
    } else {
      document.body.style.overflow = ''
      restoreRef.current?.focus()
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && open && panelRef.current) {
        const focusables = Array.from(panelRef.current.querySelectorAll<HTMLElement>('button, a[href], input, textarea, select, [tabindex]:not([tabindex="-1"])'))
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div ref={panelRef} role="dialog" aria-modal="true" aria-label={title || 'Dialog'} className="relative z-10 w-full max-w-3xl mx-4">
        <div className="bg-[#0d0e12] border border-white/10 rounded-xl p-6 shadow-2xl">
          <div className="flex justify-between items-start gap-4">
            {title && <h3 className="text-xl font-semibold">{title}</h3>}
            <button onClick={onClose} aria-label="Close dialog" className="ml-auto px-2 py-1 rounded hover:bg-white/10">✕</button>
          </div>
          <div className="mt-4">{children}</div>
        </div>
      </div>
    </div>
  )
}