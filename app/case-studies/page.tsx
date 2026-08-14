import type { Metadata } from 'next'
import React from 'react'
import Projects from '../../components/Projects'
import { getServerI18n } from '../../lib/i18n'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getServerI18n()
  return {
    title: t('caseStudies.metaTitle'),
    description: t('caseStudies.metaDesc'),
    openGraph: {
      title: t('caseStudies.ogTitle'),
      description: t('caseStudies.ogDesc'),
      url: 'https://nazarka.dev/case-studies',
      type: 'website',
      images: [{ url: '/og-preview.svg' }],
    },
  }
}

export default async function CaseStudiesPage() {
  const { t } = await getServerI18n()

  return (
    <main className="py-12 sm:py-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <span className="text-sm uppercase tracking-widest font-bold text-cyan-400">
            {t('caseStudies.eyebrow')}
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mt-4 mb-6 text-white">
            {t('caseStudies.title')}
          </h1>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            {t('caseStudies.subtitle')}
          </p>
        </div>
      </div>
      <Projects />
    </main>
  )
}