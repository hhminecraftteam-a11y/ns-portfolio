"use client"
import React from 'react'
import { useToast } from './ToastProvider'
import { useT } from './LocaleProvider'
import { ArrowUpRight } from 'lucide-react'

type TelegramButtonProps = {
  label?: string
  sublabel?: string
  variant?: 'primary' | 'ghost' | 'gradient-lg'
  className?: string
  trackLabel?: string
}

const styles: Record<string, string> = {
  primary:
    'inline-flex items-center gap-2 bg-gradient-to-br from-indigo-600 to-cyan-500 text-black font-semibold px-4 py-2.5 rounded-xl shadow-md shadow-indigo-500/25 hover:opacity-90 transition-opacity',
  ghost:
    'inline-flex items-center gap-2 border border-white/10 text-white hover:border-cyan-500/50 hover:bg-white/5 px-4 py-2.5 rounded-xl transition-all',
  'gradient-lg':
    'inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] transition-all',
}

export default function TelegramButton({
  label,
  sublabel,
  variant = 'primary',
  className = '',
  trackLabel,
}: TelegramButtonProps) {
  const { showToast } = useToast()
  const t = useT()
  const resolvedLabel = label || t('telegram.label')

  return (
    <span className="inline-flex flex-col items-center gap-1.5">
      <a
        href="https://t.me/nazarka_ceo"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          showToast(t('telegram.toast'), 'info')
          if (typeof window !== 'undefined') {
            const w = window as unknown as { dataLayer?: Array<Record<string, string>> }
            w.dataLayer?.push({ event: 'cta_click', label: trackLabel || resolvedLabel })
          }
        }}
        data-analytics-event="cta_click"
        className={`${styles[variant]} ${className}`}
      >
        {resolvedLabel}
        <ArrowUpRight className="w-4 h-4" />
      </a>
      {sublabel && <span className="text-xs text-slate-500">{sublabel}</span>}
    </span>
  )
}