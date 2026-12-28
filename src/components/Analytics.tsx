import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useI18n } from '@/i18n'
import { loadAnalytics, measurementId, trackEvent } from '@/lib/analytics'
import { Button } from '@/components/ui/Button'

const KEY = 'kavelis-analytics'
const text = {
  en: { body: 'We would like to use Google Analytics to see which pages are useful.', accept: 'Accept', decline: 'Decline' },
  ar: { body: 'نودّ استخدام Google Analytics لمعرفة الصفحات المفيدة.', accept: 'موافق', decline: 'رفض' },
}

/** Consent prompt, page views, and contact clicks. Renders nothing without a measurement ID. */
export function Analytics() {
  const { lang } = useI18n()
  const { pathname } = useLocation()
  const [choice, setChoice] = useState<'loading' | 'ask' | 'yes' | 'no'>('loading')

  useEffect(() => {
    if (!measurementId) return
    try {
      const saved = window.localStorage.getItem(KEY)
      setChoice(saved === 'yes' || saved === 'no' ? saved : 'ask')
    } catch {
      setChoice('ask')
    }
  }, [])

  useEffect(() => {
    if (choice !== 'yes') return
    loadAnalytics()
    // Wait for the new page to set its title.
    const timer = window.setTimeout(() => trackEvent('page_view', { page_location: window.location.href, page_title: document.title }), 300)
    return () => window.clearTimeout(timer)
  }, [choice, pathname])

  useEffect(() => {
    if (choice !== 'yes') return
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element | null)?.closest?.('a')?.href ?? ''
      const method = href.startsWith('https://wa.me/') ? 'whatsapp' : href.startsWith('tel:') ? 'phone' : href.startsWith('mailto:') ? 'email' : ''
      if (method) trackEvent('contact', { method })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [choice])

  if (choice !== 'ask') return null

  const decide = (value: 'yes' | 'no') => {
    setChoice(value)
    try {
      window.localStorage.setItem(KEY, value)
    } catch {
      // Storage unavailable: the choice lasts for this visit only.
    }
  }

  return (
    <div role="region" aria-label="Analytics" className="fixed bottom-4 start-4 z-nav max-w-[calc(100vw-6.5rem)] border border-navy-200 bg-white p-5 shadow-lift sm:max-w-sm">
      <p className="text-sm leading-relaxed text-charcoal-700">{text[lang].body}</p>
      <div className="mt-4 flex gap-3">
        <Button onClick={() => decide('yes')}>{text[lang].accept}</Button>
        <Button onClick={() => decide('no')} variant="secondary">{text[lang].decline}</Button>
      </div>
    </div>
  )
}
