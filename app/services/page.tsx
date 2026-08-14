import type { Metadata } from 'next'
import React from 'react'
import TelegramButton from '../../components/TelegramButton'
import { getServerI18n } from '../../lib/i18n'

type ServiceItem = {
  title: string
  description: string
  features: string[]
}

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getServerI18n()
  return {
    title: t('services.metaTitle'),
    description: t('services.metaDesc'),
    openGraph: {
      title: t('services.ogTitle'),
      description: t('services.ogDesc'),
      url: 'https://nazarka.dev/services',
      type: 'website',
      images: [{ url: '/og-preview.svg' }],
    },
  }
}

export default async function ServicesPage() {
  const { t, get } = await getServerI18n()
  const services = get('services.items') as unknown as ServiceItem[]

  return (
    <main className="max-w-7xl mx-auto py-12 sm:py-20 text-slate-100 overflow-x-hidden">
      <div className="px-4 sm:px-6 md:px-12 lg:px-24">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <span className="text-sm uppercase tracking-widest font-bold text-cyan-400">
            {t('services.eyebrow')}
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mt-4 mb-6 text-white">
            {t('services.title')}
          </h1>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12 sm:mb-16">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="card-glow glass rounded-2xl border border-white/10 p-6 sm:p-8 transition-colors"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-indigo-400 mb-4">{service.title}</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">{service.description}</p>
              <ul className="text-slate-300 space-y-2.5 text-sm">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-indigo-400 mr-3">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-white/5 text-center">
          <p className="text-slate-400 text-sm mb-6">
            {t('services.available')}
          </p>
          <TelegramButton variant="gradient-lg" label={t('services.ctaLabel')} trackLabel="services-page" />
        </div>
      </div>
    </main>
  )
}
