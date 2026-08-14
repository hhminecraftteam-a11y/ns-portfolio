"use client"
import React from 'react'
import Link from 'next/link'
import { useLocale, useT } from './LocaleProvider'
import projectsMeta from '../data/projects.json'
import { motion } from 'framer-motion'
import { ArrowUpRight, Radar, CalendarClock, BarChart3, Sparkles } from 'lucide-react'
import { staggerContainerVariants, fadeInUpVariants } from '../utils/animations'

type ProjectMeta = {
  slug: string
  title: string
  tag: string
  desc: string
  tech: string[]
  category: string
  year: string
  status: string
  accent: string
  locale?: Record<string, { title?: string; tag?: string; desc?: string; category?: string; status?: string }>
}

const projectsData = (projectsMeta as unknown as ProjectMeta[]).map((p) => ({
  ...p,
  tech: p.tech || knownTech[p.slug as keyof typeof knownTech] || [],
  category: p.category || '',
  year: p.year || '',
  status: p.status || '',
  accent: p.accent || '',
}))

const knownTech = {
  'strategic-review': ['Node.js', 'TypeScript', 'Telegram API', 'PostgreSQL', 'Redis', 'WebSockets'],
  stadnu: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Railway', 'Stripe'],
  everestx: ['React', 'TypeScript', 'D3.js', 'Node.js', 'Simulation Engine'],
}

const iconMap = {
  'strategic-review': Radar,
  stadnu: CalendarClock,
  everestx: BarChart3,
}

const accentMap: Record<string, string> = {
  'strategic-review': 'from-rose-500/20 to-orange-500/10 text-rose-400 border-rose-400/20',
  stadnu: 'from-cyan-500/20 to-indigo-500/10 text-cyan-400 border-cyan-400/20',
  everestx: 'from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-400/20',
}

export default function Projects() {
  const { locale } = useLocale()
  const t = useT()
  const projects = projectsData

  const pick = (p: ProjectMeta) => {
    const loc = p.locale && p.locale[locale]
    return {
      title: loc?.title || p.title,
      tag: loc?.tag || p.tag,
      desc: loc?.desc || p.desc,
      category: loc?.category || p.category,
      status: loc?.status || p.status,
    }
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className="py-16 lg:py-24 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[480px] h-[480px] bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[480px] h-[480px] bg-gradient-to-tr from-purple-500/10 to-pink-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
            <span className="text-xs sm:text-sm uppercase tracking-widest font-bold text-cyan-400">
              {t('projects.eyebrow')}
            </span>
          </div>
          <h2 id="projects-title" className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            {t('projects.title')}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl">
            {t('projects.subtitle')}
          </p>
        </div>

        <motion.div
          variants={staggerContainerVariants(0.1, 0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
        >
          {projects.map((p, idx) => {
            const content = pick(p)
            const Icon = iconMap[p.slug as keyof typeof iconMap] || Sparkles
            const accent = accentMap[p.slug] || accentMap['stadnu']
            return (
              <motion.div key={p.slug} variants={fadeInUpVariants} className="relative h-full">
                <Link href={`/projects/${p.slug}`} className="block h-full group outline-none">
                  <div className="card-glow relative flex flex-col justify-between h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#13151C]/80 to-[#0D0E12]/80 p-6 transition-all duration-300 hover:border-white/20 group-hover:-translate-y-1">
                    {/* Animated gradient wash */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-6">
                        <div className={`w-12 h-12 rounded-xl border bg-black/40 flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                          <Icon className={`w-6 h-6 ${accent.split(' ')[2] || 'text-cyan-400'}`} />
                        </div>
                        <span className="text-xs font-mono text-slate-500 font-semibold">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                          {content.category}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 border border-white/10 px-2.5 py-1 rounded-full">
                          {p.year}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-400 border border-emerald-400/20 px-2.5 py-1 rounded-full">
                          {content.status}
                        </span>
                      </div>

                      <h3 className="font-bold text-xl text-white mb-2 group-hover:text-white transition-colors">
                        {content.title}
                      </h3>
                      <p className="text-sm text-slate-500 mb-3">{content.tag}</p>
                      <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors leading-relaxed">
                        {content.desc}
                      </p>
                    </div>

                    {/* Tech badges */}
                    <div className="relative z-10 mt-6 flex flex-wrap gap-1.5">
                      {p.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-400 group-hover:border-white/20 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="relative z-10 mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                      <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                        {t('projects.caseStudy')}
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}