"use client"
import React from 'react'
import { Check, Zap, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { staggerContainerVariants, fadeInUpVariants } from '../utils/animations'
import { useToast } from './ToastProvider'
import { useT } from './LocaleProvider'

type Tier = {
  name: string
  price: string
  featured: boolean
  description: string
  bullets: string[]
  cta: string
}

const tierIds = [1, 2, 3]

export default function Pricing() {
  const { showToast } = useToast()
  const t = useT()
  const tiers = t('pricing.tiers') as unknown as Tier[]
  const pricingTiers = tiers.map((tier, idx) => ({ id: tierIds[idx] ?? idx + 1, ...tier }))

  const pricingSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'NS Engineering Services',
    itemListElement: pricingTiers.map((tier) => ({
      '@type': 'Offer',
      name: tier.name,
      description: tier.description,
      priceSpecification: {
        '@type': 'PriceSpecification',
        price: tier.id === 3 ? '0' : tier.price.replace(/[^0-9]/g, '').slice(0, 6),
        priceCurrency: 'USD',
      },
    })),
  }

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-16 lg:py-24 relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />

      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-cyan-500/10 to-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <motion.p
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-xs sm:text-sm uppercase tracking-widest font-bold text-cyan-400 mb-4"
          >
            {t('pricing.eyebrow')}
          </motion.p>
          <motion.h2
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.05}
            id="pricing-title"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4"
          >
            {t('pricing.title')}
          </motion.h2>
          <motion.p
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.1}
            className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto"
          >
            {t('pricing.subtitle')}
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainerVariants(0.05, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-stretch"
        >
          {pricingTiers.map((tier) => (
            <motion.div
              key={tier.id}
              variants={fadeInUpVariants}
              className={`relative flex flex-col h-full rounded-2xl border p-6 sm:p-8 transition-all duration-300 ${
                tier.featured
                  ? 'border-indigo-500/40 bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-transparent shadow-2xl shadow-indigo-500/15 md:-mt-4 md:mb-4'
                  : 'border-white/10 bg-white/[0.03] hover:border-white/20'
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <div className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-indigo-500/30">
                    <Zap className="w-3.5 h-3.5" />
                    {t('pricing.mostBooked')}
                  </div>
                </div>
              )}

              <div className="flex flex-col justify-between h-full">
                <div>
                  <h3 className={`text-xl font-bold mb-2 ${tier.featured ? 'text-white' : 'text-slate-100'}`}>
                    {tier.name}
                  </h3>
                  <p className="text-slate-400 text-sm mb-7">{tier.description}</p>

                  <div className="mb-8">
                    <p
                      className={`text-3xl font-black mb-1 ${
                        tier.featured
                          ? 'bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent'
                          : 'text-white'
                      }`}
                    >
                      {tier.price}
                    </p>
                    <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                      {t('pricing.projectPricing')}
                    </p>
                  </div>

                  <ul className="space-y-3.5 mb-10">
                    {tier.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                            tier.featured ? 'bg-indigo-500/20 text-indigo-400' : 'bg-cyan-500/15 text-cyan-400'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-6 border-t border-white/10">
                  <a
                    href="https://t.me/nazarka_ceo"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => showToast(t('pricing.discussToast', { tier: tier.name }), 'info')}
                    className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all duration-300 ${
                      tier.featured
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/40 hover:scale-[1.02]'
                        : 'border border-white/10 text-white hover:border-cyan-500/50 hover:bg-white/5'
                    }`}
                  >
                    {t('pricing.discuss')}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <p className="text-[11px] text-slate-500 text-center mt-3 uppercase tracking-wider">
                    {tier.cta}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <p className="text-slate-400 mb-4">
            {t('pricing.customLine')}
          </p>
          <a
            href="https://t.me/nazarka_ceo"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => showToast(t('pricing.discussToast', { tier: t('pricing.customPrice') }), 'info')}
            className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors underline underline-offset-4"
          >
            {t('pricing.schedule')} →
          </a>
        </div>
      </div>
    </section>
  )
}