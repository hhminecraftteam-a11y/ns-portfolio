import '../styles/globals.css'
import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter } from 'next/font/google'
import React from 'react'
import LocaleProvider from '../components/LocaleProvider'
import ConsentBanner from '../components/ConsentBanner'
import Analytics from '../components/Analytics'
import { ToastProvider } from '../components/ToastProvider'
import RootLayoutClient from './layout-client'
import { JsonLd } from '../components/JsonLd'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ScrollToTop from '../components/ScrollToTop'

const siteUrl = 'https://nazarka.dev'
const siteName = 'NS — Nazar Semenenko'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
})
const title = 'NS — Nazar Semenenko | AI Product Engineer'
const description =
  'Elite product engineering by Nazar Semenenko. Founder of Strategic Review, builder of Städnu & EverestX. Bespoke web apps, AI integrations, Telegram automation and high-performance architectures.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${siteName}`,
  },
  description,
  applicationName: siteName,
  keywords: [
    'AI product engineer',
    'Nazar Semenenko',
    'Strategic Review',
    'Städnu',
    'EverestX',
    'Next.js developer',
    'Telegram automation',
    'vibe coding',
    'full-stack development',
  ],
  authors: [{ name: 'Nazar Semenenko', url: 'https://t.me/nazarka_ceo' }],
  creator: 'Nazar Semenenko',
  alternates: {
    canonical: siteUrl,
    languages: {
      en: siteUrl,
      uk: `${siteUrl}/ua`,
      ru: `${siteUrl}/ru`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['uk_UA', 'ru_RU'],
    url: siteUrl,
    siteName,
    title,
    description,
    images: [
      {
        url: '/og-preview.svg',
        width: 1200,
        height: 630,
        alt: 'NS — Nazar Semenenko — AI Product Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-preview.svg'],
    creator: '@nazarka_ceo',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`overflow-x-hidden ${jakarta.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
    >
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
      </head>
      <body className="overflow-x-hidden">
        <JsonLd />
        {/* Mouse-following orb */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden blur-3xl orb-anim"
          style={{
            background: `radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.12), transparent 55%)`,
          }}
          aria-hidden="true"
        />
        <ToastProvider>
          <LocaleProvider>
            <RootLayoutClient>
              <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 bg-white/5 text-white px-3 py-2 rounded">Skip to content</a>
              <Header />
              <main id="main" className="min-h-screen text-slate-100 overflow-x-hidden">{children}</main>
              <Footer />
              <ScrollToTop />
              <ConsentBanner />
              <Analytics />
            </RootLayoutClient>
          </LocaleProvider>
        </ToastProvider>
      </body>
    </html>
  )
}