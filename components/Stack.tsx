"use client"
import React from 'react'
import { useT } from './LocaleProvider'
import { motion } from 'framer-motion'
import { BrainCircuit, Boxes, Cloud, Wrench } from 'lucide-react'
import { staggerContainerVariants, fadeInUpVariants } from '../utils/animations'

const sectionIcons = [BrainCircuit, Boxes, Cloud, Wrench]

export default function Stack() {
  const t = useT()
  const sections = t('stack.sections') as unknown as { title: string; items: string[] }[]

  return (
    <section id="stack" aria-labelledby="stack-title" className="py-16 lg:py-24 relative overflow-hidden">
      <div className="absolute top-1/4 -left-24 w-72 h-72 bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-14">
          <motion.span
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest font-bold text-cyan-400"
          >
            {t('stack.eyebrow')}
          </motion.span>
          <motion.h2
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.05}
            id="stack-title"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white mt-4 mb-4"
          >
            {t('stack.title')}
          </motion.h2>
        </div>

        <motion.div
          variants={staggerContainerVariants(0.05, 0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {sections.map((s, idx) => {
            const Icon = sectionIcons[idx % sectionIcons.length]
            return (
              <motion.div
                key={idx}
                variants={fadeInUpVariants}
                className="card-glow group rounded-2xl border border-white/10 bg-[#13151C]/60 backdrop-blur-sm p-6 transition-colors hover:border-white/20"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="font-semibold text-white">{s.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((it, i) => (
                    <span
                      key={i}
                      className="text-xs px-2.5 py-1.5 bg-white/[0.04] border border-white/10 rounded-lg text-slate-300 group-hover:border-white/20 group-hover:text-white transition-colors"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}