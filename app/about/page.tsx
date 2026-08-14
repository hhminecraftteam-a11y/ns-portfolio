import type { Metadata } from 'next'
import React from 'react'
import TelegramButton from '../../components/TelegramButton'
import { getServerI18n } from '../../lib/i18n'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getServerI18n()
  return {
    title: t('about.metaTitle'),
    description: t('about.metaDesc'),
    openGraph: {
      title: t('about.ogTitle'),
      description: t('about.ogDesc'),
      url: 'https://nazarka.dev/about',
      type: 'profile',
      images: [{ url: '/og-preview.svg' }],
    },
    twitter: {
      card: 'summary',
      title: t('about.twitterTitle'),
      description: t('about.twitterDesc'),
      images: ['/og-preview.svg'],
    },
  }
}

export default async function AboutPage() {
  const { t, get } = await getServerI18n()
  const expertise = get('about.expertise') as unknown as string[]
  const experience = get('about.experience') as unknown as { title: string; desc: string }[]

  return (
    <main className="max-w-7xl mx-auto py-12 sm:py-20 text-slate-100 overflow-x-hidden">
      <div className="px-4 sm:px-6 md:px-12 lg:px-24">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight md:leading-none mb-8 tracking-tight text-white">
          {t('about.title')}
        </h1>

        <section className="mb-12 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-white">{t('about.storyTitle')}</h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl">
            {t('about.story')}
          </p>
        </section>

        <section className="mb-12 sm:mb-20 grid md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-indigo-400 mb-4">{t('about.expertiseTitle')}</h3>
            <ul className="space-y-4 text-slate-300 text-base sm:text-lg">
              {expertise.map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-indigo-400 mr-3">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-indigo-400 mb-4">{t('about.experienceTitle')}</h3>
            <dl className="space-y-5">
              {experience.map((item, idx) => (
                <div key={idx} className="glass rounded-xl border border-white/10 p-5">
                  <dt className="font-medium text-white mb-1">{item.title}</dt>
                  <dd className="text-slate-400 text-sm">{item.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="glass rounded-2xl border border-white/10 p-6 sm:p-10 md:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-white">{t('about.ctaTitle')}</h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            {t('about.ctaText')}
          </p>
          <TelegramButton variant="gradient-lg" label={t('about.ctaLabel')} trackLabel="about-page" />
        </section>
      </div>
    </main>
  )
}
