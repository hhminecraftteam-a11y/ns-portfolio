import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import fs from 'fs'
import path from 'path'
import { ChevronRight, Code2, Zap, BarChart3, Cpu } from 'lucide-react'
import TelegramButton from '../../../components/TelegramButton'
import { getServerI18n } from '../../../lib/i18n'
import type { Locale } from '../../../lib/i18n'

type CaseStudy = {
  slug: string
  title: string
  tagline: string
  year: string
  role: string
  status: string
  category: string
  description: string
  problem: string
  vision: string
  stack: Record<string, string>
  architecture: { points: string[] }
  features: Array<{ title: string; description: string }>
  metrics: Record<string, string | number>
  impact: string
  technicalHighlights: string[]
  locale?: Partial<Record<Locale, Partial<CaseStudy>>>
}

export const dynamic = 'force-dynamic'
export const dynamicParams = false

function getCaseStudies(): CaseStudy[] {
  const file = path.join(process.cwd(), 'data', 'casestudies.json')
  return JSON.parse(fs.readFileSync(file, 'utf-8')) as CaseStudy[]
}

function pick(cs: CaseStudy, locale: Locale): CaseStudy {
  const l = cs.locale?.[locale]
  if (!l) return cs
  return {
    ...cs,
    title: l.title || cs.title,
    tagline: l.tagline || cs.tagline,
    role: l.role || cs.role,
    status: l.status || cs.status,
    category: l.category || cs.category,
    description: l.description || cs.description,
    problem: l.problem || cs.problem,
    vision: l.vision || cs.vision,
    stack: l.stack || cs.stack,
    architecture: l.architecture || cs.architecture,
    features: l.features || cs.features,
    metrics: l.metrics || cs.metrics,
    impact: l.impact || cs.impact,
    technicalHighlights: l.technicalHighlights || cs.technicalHighlights,
  }
}

export function generateStaticParams() {
  return getCaseStudies().map((p) => ({ slug: p.slug }))
}

const siteUrl = 'https://nazarka.dev'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const { locale, t } = await getServerI18n()
  const caseStudy = getCaseStudies().find((p) => p.slug === slug)
  if (!caseStudy) return { title: t('cs.notFound') }
  const cs = pick(caseStudy, locale)
  const url = `${siteUrl}/projects/${slug}`
  return {
    title: `${cs.title} — ${cs.tagline}`,
    description: cs.description,
    keywords: [cs.title, cs.category, 'case study', 'NS portfolio'],
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'article',
      title: `${cs.title} — ${cs.tagline}`,
      description: cs.description,
      url,
      siteName: 'NS — Nazar Semenenko',
      publishedTime: `${cs.year}-01-01`,
      images: [{ url: '/og-preview.svg', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${cs.title} — ${cs.tagline}`,
      description: cs.description,
      images: ['/og-preview.svg'],
    },
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { locale, t } = await getServerI18n()
  const caseStudy = getCaseStudies().find((p) => p.slug === slug)
  if (!caseStudy) notFound()
  const cs = pick(caseStudy, locale)

  const canonical = `${siteUrl}/projects/${slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${cs.title} — ${cs.tagline}`,
    description: cs.description,
    datePublished: `${cs.year}-01-01`,
    author: {
      '@type': 'Person',
      name: 'Nazar Semenenko',
      url: 'https://t.me/nazarka_ceo',
    },
    publisher: {
      '@type': 'Person',
      name: 'Nazariy Semenenko',
    },
    mainEntityOfPage: canonical,
    keywords: cs.category,
  }

  return (
    <main className="overflow-x-hidden bg-gradient-to-b from-[#08090C] to-[#0F1117]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Navigation */}
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 text-xs sm:text-sm text-slate-400" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-white transition-colors">{t('cs.home')}</Link>
        <ChevronRight className="inline mx-2 w-4 h-4" />
        <Link href="/#projects" className="hover:text-white transition-colors">{t('cs.projects')}</Link>
        <ChevronRight className="inline mx-2 w-4 h-4" />
        <span className="text-slate-300 break-words">{cs.title}</span>
      </nav>

      {/* Hero Header */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 md:py-20">
        <div className="space-y-4 mb-8">
          <div className="flex flex-wrap gap-3 items-center">
            <span className="text-xs font-mono text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-400/20">
              {cs.year}
            </span>
            <span className="text-xs font-mono text-indigo-400 bg-indigo-400/10 px-3 py-1 rounded-full border border-indigo-400/20">
              {t('cs.role')}: {cs.role}
            </span>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
              ● {cs.status}
            </span>
            <span className="text-xs font-mono text-slate-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
              {cs.category}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black bg-gradient-to-r from-white via-cyan-200 to-indigo-400 bg-clip-text text-transparent leading-tight">
            {cs.title}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-slate-300 font-medium">
            {cs.tagline}
          </p>
          <p className="text-slate-400 max-w-3xl text-base leading-relaxed">
            {cs.description}
          </p>
        </div>
      </section>

      {/* Problem & Vision */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <div className="card-glow glass rounded-2xl border border-white/10 p-6 sm:p-8">
            <h2 className="text-lg font-bold text-cyan-400 mb-4">{t('cs.problem')}</h2>
            <p className="text-slate-300 leading-relaxed">{cs.problem}</p>
          </div>
          <div className="card-glow glass rounded-2xl border border-white/10 p-6 sm:p-8">
            <h2 className="text-lg font-bold text-indigo-400 mb-4">{t('cs.vision')}</h2>
            <p className="text-slate-300 leading-relaxed">{cs.vision}</p>
          </div>
        </div>
      </section>

      {/* Architecture & Engineering */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-white flex items-center gap-3">
          <Code2 className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-400" />
          {t('cs.architectureTitle')}
        </h2>

        <div className="mb-12 card-glow glass rounded-2xl border border-white/10 p-6 sm:p-8">
          <h3 className="text-lg font-bold text-cyan-300 mb-6">{t('cs.coreArchitecture')}</h3>
          <ul className="space-y-3">
            {cs.architecture.points.map((point, idx) => (
              <li key={idx} className="flex gap-4 text-slate-300 text-sm sm:text-base">
                <span className="text-cyan-400 font-bold flex-shrink-0">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(cs.stack).map(([category, tech]) => (
            <div key={category} className="card-glow glass rounded-xl border border-white/10 p-6">
              <h4 className="text-sm font-bold text-indigo-300 uppercase tracking-wider mb-3">
                {category}
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed">{tech}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Key Features & Innovation */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-white flex items-center gap-3">
          <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-400" />
          {t('cs.keyFeatures')}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {cs.features.map((feature, idx) => (
            <div key={idx} className="card-glow glass rounded-xl border border-white/10 p-6 group">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 border border-emerald-400/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Cpu className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Impact & Results */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-white flex items-center gap-3">
              <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />
              {t('cs.performanceTitle')}
            </h2>
            <div className="space-y-4">
              {Object.entries(cs.metrics).map(([key, value]) => (
                <div key={key} className="glass rounded-lg border border-white/10 p-4 flex items-center justify-between gap-3">
                  <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold break-words">
                    {key}
                  </p>
                  <p className="text-lg font-bold text-white whitespace-nowrap">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-white">{t('cs.impactTitle')}</h2>
            <div className="card-glow glass rounded-2xl border border-white/10 p-6 sm:p-8 bg-gradient-to-br from-purple-500/10 to-pink-500/10">
              <p className="text-slate-200 leading-relaxed text-base sm:text-lg">{cs.impact}</p>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold my-8 text-white">{t('cs.techHighlights')}</h2>
            <div className="space-y-4">
              {cs.technicalHighlights.map((highlight, idx) => (
                <div key={idx} className="glass rounded-xl border border-white/10 p-5 sm:p-6 flex gap-4">
                  <span className="text-cyan-400 font-bold text-lg flex-shrink-0 w-8">{idx + 1}.</span>
                  <p className="text-slate-300 text-sm sm:text-base">{highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 mb-12 text-center">
        <div className="card-glow glass rounded-2xl border border-white/10 bg-gradient-to-r from-indigo-500/10 via-transparent to-cyan-500/10 p-6 sm:p-10 md:p-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4">
            {t('cs.ctaTitle')}
          </h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            {t('cs.ctaText')}
          </p>
          <TelegramButton variant="gradient-lg" trackLabel={`case-study-${slug}`} />
        </div>
      </section>

      {/* Back Link */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors underline underline-offset-4"
        >
          <ChevronRight className="w-4 h-4 rotate-180" />
          {t('cs.backProjects')}
        </Link>
      </section>
    </main>
  )
}