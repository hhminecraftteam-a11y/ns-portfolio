import { cookies } from 'next/headers'
import en from '../locales/en.json'
import ua from '../locales/ua.json'
import ru from '../locales/ru.json'

export type Locale = 'en' | 'ua' | 'ru'
export const locales: Locale[] = ['en', 'ua', 'ru']
export const COOKIE_NAME = 'ns_locale'

const dictionaries = { en, ua, ru } as const

export async function getServerLocale(): Promise<Locale> {
  const cookieStore = await cookies()
  const value = cookieStore.get(COOKIE_NAME)?.value
  return value === 'ua' || value === 'ru' ? value : 'en'
}

export type ServerI18n = {
  locale: Locale
  get: (key: string) => unknown
  t: (key: string, vars?: Record<string, string>) => string
}

export async function getServerI18n(): Promise<ServerI18n> {
  const locale = await getServerLocale()
  const dict = dictionaries[locale]

  const resolve = (key: string): unknown => {
    const parts = key.split('.')
    let cur: unknown = dict
    for (const p of parts) {
      if (cur && typeof cur === 'object' && p in (cur as Record<string, unknown>)) {
        cur = (cur as Record<string, unknown>)[p]
      } else {
        return undefined
      }
    }
    return cur
  }

  return {
    locale,
    get: resolve,
    t: (key: string, vars?: Record<string, string>): string => {
      const value = resolve(key)
      if (typeof value !== 'string') return key
      if (!vars) return value
      return Object.entries(vars).reduce(
        (acc, [k, v]) => acc.replace(new RegExp(`\{${k}\}`, 'g'), v),
        value
      )
    },
  }
}
