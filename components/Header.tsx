"use client"
import React, { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useLocale, useT } from './LocaleProvider'
import { useToast } from './ToastProvider'
import { AnimatePresence, motion } from 'framer-motion'

const NAV_LINKS: Array<{ key: string; href: string }> = [
  { key: 'nav.work', href: '#projects' },
  { key: 'nav.process', href: '#process' },
  { key: 'nav.pricing', href: '#pricing' },
  { key: 'nav.stack', href: '#stack' },
]

function MagneticButton({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  const ref = React.useRef<HTMLAnchorElement | null>(null)

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.2
    const y = (e.clientY - rect.top - rect.height / 2) * 0.35
    el.style.transform = `translate(${x}px, ${y}px)`
  }
  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'translate(0, 0)'
  }

  return (
    <a
      ref={ref}
      href="https://t.me/nazarka_ceo"
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative inline-flex items-center gap-2 bg-gradient-to-br from-indigo-600 to-cyan-500 text-black font-semibold px-4 py-2.5 rounded-xl shadow-md shadow-indigo-500/25 transition-all duration-300 ease-out will-change-transform"
    >
      {children}
    </a>
  )
}

export default function Header() {
  const { setLocale, locale } = useLocale()
  const t = useT()
  const { showToast } = useToast()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const handleTelegramClick = () => {
    showToast(t('header.telegramToast'), 'info')
  }

  const closeMenu = () => setMobileOpen(false)

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#08090C]/85 backdrop-blur-xl border-b border-white/10'
            : 'bg-[#08090C]/40 backdrop-blur-md border-b border-transparent'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <Image
              src="/logo.jpg"
              alt="NS Logo"
              width={40}
              height={40}
              className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-full border border-white/10 hover:border-indigo-500/50 transition-all duration-300"
            />
            <span className="hidden sm:inline text-sm font-semibold tracking-wide text-slate-200">
              Nazar Semenenko
              <span className="block text-[11px] font-normal text-slate-500 leading-tight">{t('header.brandSubtitle')}</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label={t('header.drawer')}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm text-slate-300 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
              >
                {t(link.key)}
              </a>
            ))}
          </nav>

          {/* Right: availability + telegram + locale + mobile toggle */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <div className="hidden xl:flex items-center gap-2 text-xs text-slate-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              {t('header.available')}
            </div>

            <div className="hidden md:block">
              <MagneticButton onClick={handleTelegramClick}>
                <span className="w-1.5 h-1.5 rounded-full bg-black/40" aria-hidden="true" />
                {t('header.telegram')}
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>

            {/* Language switcher */}
            <div className="flex items-center gap-0.5 bg-white/5 border border-white/10 rounded-lg p-0.5">
              {(['en', 'ua', 'ru'] as const).map((l) => (
                <button
                  key={l}
                  aria-pressed={locale === l}
                  title={l === 'en' ? 'English' : l === 'ua' ? 'Українська' : 'Русский'}
                  className={`px-1.5 sm:px-2 py-1 rounded-md text-[11px] sm:text-xs font-semibold transition-colors ${
                    locale === l ? 'bg-indigo-600/80 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  onClick={() => setLocale(l)}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t('header.menuClose') : t('header.menuOpen')}
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-1.5 sm:p-2 text-slate-200 hover:bg-white/5 rounded-lg border border-white/10"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>
      </header>

      {/* Mobile full-screen overlay menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-0 left-0 w-full h-screen lg:hidden z-[9999] bg-slate-950/95 backdrop-blur-md flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label={t('header.drawer')}
          >
            {/* Glow accent */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-600 via-cyan-500 to-purple-600" />

            {/* Header row of the overlay */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <span className="text-[11px] uppercase tracking-widest text-slate-500 font-semibold">
                {t('header.drawer')}
              </span>
              <button
                aria-label={t('header.menuClose')}
                onClick={closeMenu}
                className="p-2 text-slate-200 hover:bg-white/5 rounded-lg border border-white/10"
              >
                <X size={18} />
              </button>
            </div>

            {/* Nav content */}
            <div className="flex-1 overflow-y-auto px-6">
              <nav className="flex flex-col gap-1" aria-label={t('header.drawer')}>
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06 }}
                    className="group flex items-center justify-between px-4 py-4 rounded-xl text-slate-200 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-all"
                  >
                    <span className="font-medium">{t(link.key)}</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                  </motion.a>
                ))}
              </nav>
            </div>

            {/* Bottom actions */}
            <div className="px-6 pb-10 pt-6 space-y-5 border-t border-white/5">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                {t('header.available')}
              </div>
              <a
                href="https://t.me/nazarka_ceo"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  closeMenu()
                  handleTelegramClick()
                }}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-br from-indigo-600 to-cyan-500 text-black font-semibold px-4 py-3 rounded-xl shadow-lg shadow-indigo-500/25 hover:opacity-90 transition-opacity"
              >
                {t('header.telegram')}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}