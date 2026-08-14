"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useT } from './LocaleProvider'
import { fadeInUpVariants, staggerContainerVariants } from '../utils/animations'

export default function Process() {
  const t = useT()
  const steps = t('process.steps') as unknown as { title: string; description: string }[]

  return (
    <section id="process" aria-labelledby="process-title" className="py-16 lg:py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/2 left-0 w-96 h-96 bg-gradient-to-tr from-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <motion.h2
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4"
            id="process-title"
          >
            {t('process.title')}
          </motion.h2>
          <motion.p
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            custom={0.1}
            viewport={{ once: true }}
            className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto"
          >
            {t('process.subtitle')}
          </motion.p>
        </div>

        {/* Steps */}
        <motion.div
          variants={staggerContainerVariants(0.2, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {steps.map((step, idx) => {
            return (
              <motion.div
                key={idx}
                variants={fadeInUpVariants}
                className="group relative"
              >
                {/* Connector line (hidden on mobile) */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 -right-6 w-12 h-0.5 bg-gradient-to-r from-cyan-500/30 to-transparent" />
                )}

                <div className="flex flex-col h-full p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent hover:border-cyan-500/30 transition-all duration-300">
                  {/* Step number */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-indigo-500 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity" />
                      <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-indigo-500 flex items-center justify-center font-bold text-white">
                        {idx + 1}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-400 flex-grow">
                    {step.description}
                  </p>

                  {/* Checkmark */}
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
