"use client"
import React, { useState } from 'react'
import { useT } from './LocaleProvider'

export default function ConsentBanner(){
  const t = useT()
  const [show, setShow] = useState(false)

  // Initialize from localStorage to avoid setState in effect
  React.useState(() => {
    try{ return !localStorage.getItem('ns_analytics_consent') }catch{ return true }
  })

  function accept(){
    try { localStorage.setItem('ns_analytics_consent','granted') } catch{ /* ignore */ }
    // dispatch event so Analytics component can pick it up
    const evt = new Event('ns-analytics-consent-granted')
    window.dispatchEvent(evt)
    setShow(false)
  }
  function decline(){
    try { localStorage.setItem('ns_analytics_consent','denied') } catch{ /* ignore */ }
    setShow(false)
  }

  if(!show) return null
  return (
    <div role="region" aria-label={t('consent.label')} className="fixed bottom-4 sm:bottom-8 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-full sm:max-w-md z-50 bg-black/80 backdrop-blur-xl border border-white/5 rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
      <p className="text-sm text-slate-400">{t('consent.text')}</p>
      <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-end flex-wrap">
        <button onClick={decline} className="rounded-lg px-4 py-2 text-sm bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-sm">
          {t('consent.decline')}
        </button>
        <button onClick={accept} className="rounded-lg px-4 py-2 text-sm bg-indigo-600 hover:bg-cyan-500 text-black font-medium transition-all">
          {t('consent.accept')}
        </button>
      </div>
    </div>
  )
}