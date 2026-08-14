"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { useT } from './LocaleProvider'
import { staggerContainerVariants, fadeInUpVariants } from '../utils/animations'

type Testimonial = {
  quote: string
  author: string
  role: string
  project: string
  href: string
}

export default function Testimonials() {
  const t = useT()
  const testimonials = t('testimonials.items') as unknown as Testimonial[]

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="py-16 lg:py-24 relative overflow-hidden">
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-40 w-96 h-96 bg-gradient-to-tr from-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <motion.p
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-xs sm:text-sm uppercase tracking-widest font-bold text-cyan-400 mb-4"
          >
            {t('testimonials.eyebrow')}
          </motion.p>
          <motion.h2
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.05}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4"
          >
            {t('testimonials.title')}
          </motion.h2>
          <motion.p
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.1}
            className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto"
          >
            {t('testimonials.subtitle')}
          </motion.p>
        </div>

        <motion.div
          variants={staggerContainerVariants(0.1, 0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((item, i) => (
            <motion.figure
              key={i}
              variants={fadeInUpVariants}
              className="card-glow group relative flex flex-col justify-between h-full rounded-2xl border border-white/10 bg-[#13151C]/60 backdrop-blur-sm p-6 sm:p-8 transition-colors hover:border-white/20"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <Quote className="w-8 h-8 text-cyan-400/40 group-hover:text-cyan-400/80 transition-colors" aria-hidden="true" />
                  <div className="flex gap-0.5" aria-label={t('testimonials.stars')}>
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 text-amber-400/80 fill-amber-400" aria-hidden="true" />
                    ))}
                  </div>
                </div>
                <blockquote className="text-slate-200 leading-relaxed mb-8">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="border-t border-white/5 pt-6">
                <p className="font-semibold text-white mb-1">{item.author}</p>
                <p className="text-sm text-slate-500 mb-3">{item.role}</p>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  {t('testimonials.readCase', { project: item.project })} →
                </a>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}