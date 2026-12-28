import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { en, type Dictionary } from '@/i18n/en'
import { ar } from '@/i18n/ar'

export type Language = 'en' | 'ar'
export type Direction = 'ltr' | 'rtl'

const dictionaries: Record<Language, Dictionary> = { en, ar }

/**
 * The address decides the language: Arabic pages live under /ar, so search
 * engines can index both versions and a shared link always opens as sent.
 */
export function languageFromPath(pathname: string): Language {
  return pathname === '/ar' || pathname.startsWith('/ar/') ? 'ar' : 'en'
}

export const basenameFor = (lang: Language) => (lang === 'ar' ? '/ar' : '/')

interface I18nValue {
  lang: Language
  dir: Direction
  t: Dictionary
}

const I18nContext = createContext<I18nValue | null>(null)

export function LanguageProvider({ lang, children }: { lang: Language; children: ReactNode }) {
  const value = useMemo<I18nValue>(() => ({ lang, dir: lang === 'ar' ? 'rtl' : 'ltr', t: dictionaries[lang] }), [lang])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used inside <LanguageProvider>.')
  }
  return context
}
