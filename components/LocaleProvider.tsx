"use client"
import React, { createContext, useContext, useMemo, useCallback, useSyncExternalStore } from 'react'
import { useRouter } from 'next/navigation'
import en from '../locales/en.json'
import ua from '../locales/ua.json'
import ru from '../locales/ru.json'

export type Locale = 'en' | 'ua' | 'ru'
export const locales: Locale[] = ['en', 'ua', 'ru']
export const COOKIE_NAME = 'ns_locale'

type Translation = Record<string, unknown>
type Translations = Record<Locale, Translation>

const translations: Translations = { en, ua, ru }

function cookieValue(): string {
  if (typeof document === 'undefined') return ''
  const match = document.cookie.split('; ').find((c) => c.startsWith(`${COOKIE_NAME}=`))
  return match ? decodeURIComponent(match.split('=')[1] || '') : ''
}

function detectLocale(): Locale {
  const fromCookie = cookieValue()
  if ((locales as string[]).includes(fromCookie)) return fromCookie as Locale
  if (typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem('ns_locale')
    if (saved && (locales as string[]).includes(saved)) return saved as Locale
  }
  if (typeof navigator !== 'undefined') {
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en'
    const lower = nav.toLowerCase()
    if (lower.startsWith('uk') || lower.startsWith('uk-')) return 'ua'
    if (lower.startsWith('ru') || lower.startsWith('ru-')) return 'ru'
  }
  return 'en'
}

// External store so the provider is lint-clean and hydration-safe.
let currentLocale: Locale = 'en'
let initialized = false
const localeListeners = new Set<() => void>()

function subscribe(callback: () => void): () => void {
  localeListeners.add(callback)
  return () => { localeListeners.delete(callback) }
}

function getSnapshot(): Locale {
  if (!initialized) {
    currentLocale = detectLocale()
    initialized = true
  }
  return currentLocale
}

function getServerSnapshot(): Locale {
  return 'en'
}

const LocaleContext = createContext({
  locale: 'en' as Locale,
  setLocale: (_l: Locale): void => {},
  t: (_k: string, _vars?: Record<string, string>): string => '',
})

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const setLocale = useCallback((l: Locale) => {
    currentLocale = l
    initialized = true
    localeListeners.forEach((cb) => cb())
    try {
      localStorage.setItem('ns_locale', l)
    } catch { /* ignore */ }
    try {
      document.cookie = `${COOKIE_NAME}=${l}; path=/; max-age=31536000; samesite=lax`
    } catch { /* ignore */ }
    router.refresh()
  }, [router])

  const t = useCallback((key: string, vars?: Record<string, string>): string => {
    const parts = key.split('.')
    let cur: unknown = translations[currentLocale]
    for (const p of parts) {
      if (cur && typeof cur === 'object' && p in cur) cur = (cur as Translation)[p]
      else return key
    }
    if (typeof cur !== 'string') return cur as string
    if (!vars) return cur
    return Object.entries(vars).reduce(
      (acc, [k, v]) => acc.replace(new RegExp(`\{${k}\}`, 'g'), v),
      cur
    )
  }, [])

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t])
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  return useContext(LocaleContext)
}
export function useT() {
  const ctx = useContext(LocaleContext)
  return ctx.t
}

export default LocaleProvider