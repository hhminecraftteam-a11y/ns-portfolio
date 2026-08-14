"use client"
import React from 'react'
import { Mail, Github, Linkedin, Send, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { fadeInUpVariants } from '../utils/animations'
import { useToast } from './ToastProvider'
import { useT } from './LocaleProvider'

const socialLinks = [
  { icon: Github, href: 'https://github.com/nazarka', label: 'GitHub', color: 'hover:text-slate-300' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/nazarka', label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: Send, href: 'https://t.me/nazarka_ceo', label: 'Telegram', color: 'hover:text-cyan-400' },
  { icon: Mail, href: 'mailto:hello@nazarka.dev', label: 'Email', color: 'hover:text-indigo-400' },
]

export default function Footer() {
  const { showToast } = useToast()
  const t = useT()

  const navLinks = t('footer.links.navigation') as unknown as { label: string; href: string }[]
  const projectLinks = t('footer.links.projects') as unknown as { label: string; href: string }[]
  const exploreLinks = t('footer.links.explore') as unknown as { label: string; href: string }[]

  return (
    <footer className="relative overflow-hidden border-t border-white/5 mt-0">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/90 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-72 bg-gradient-to-b from-indigo-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* CTA strip */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-indigo-500/10 via-transparent to-cyan-500/10 p-8 md:p-12 mb-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.15),transparent_50%)]" />
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 relative">
            {t('footer.ctaTitle')}
          </h2>
          <p className="text-slate-300 mb-8 max-w-xl mx-auto relative">
            {t('footer.ctaText')}
          </p>
          <a
            href="https://t.me/nazarka_ceo"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => showToast(t('footer.telegramToast'), 'info')}
            className="relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-cyan-500 text-black font-bold rounded-xl shadow-lg shadow-indigo-500/25 hover:opacity-90 hover:scale-[1.02] transition-all"
          >
            <Send className="w-5 h-5" />
            {t('footer.ctaButton')}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Main footer content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="col-span-2 md:col-span-1"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center font-bold text-white mb-4 shadow-lg shadow-indigo-500/20">
              NS
            </div>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              {t('footer.brandText')}
            </p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className={`w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-slate-400 transition-all duration-300 hover:border-white/30 hover:bg-white/5 ${link.color}`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            custom={0.05}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t('footer.colNav')}</h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            custom={0.1}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t('footer.colProjects')}</h4>
            <ul className="space-y-2.5">
              {projectLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            variants={fadeInUpVariants}
            initial="hidden"
            whileInView="visible"
            custom={0.15}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{t('footer.colExplore')}</h4>
            <ul className="space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom footer */}
        <motion.div
          variants={fadeInUpVariants}
          initial="hidden"
          whileInView="visible"
          custom={0.2}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between text-sm text-slate-500"
        >
          <div className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt="NS Logo"
              width={32}
              height={32}
              className="w-8 h-8 object-contain opacity-80 hover:opacity-100 transition-opacity"
            />
            <p>{t('footer.copyright')}</p>
          </div>
          <p className="mt-4 md:mt-0">{t('footer.crafted')}</p>
        </motion.div>
      </div>
    </footer>
  )
}