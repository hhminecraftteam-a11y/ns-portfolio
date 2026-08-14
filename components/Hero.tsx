"use client"
import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useT } from './LocaleProvider'
import { useToast } from './ToastProvider'

function useOrbs(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const canvasEl = canvas
    const ctx = canvasEl.getContext('2d')!
    if (!ctx) return

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const dpr = Math.max(1, window.devicePixelRatio || 1)
    let w = canvasEl.clientWidth
    let h = canvasEl.clientHeight

    function resize() {
      w = canvasEl.clientWidth
      h = canvasEl.clientHeight
      canvasEl.width = Math.round(w * dpr)
      canvasEl.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const ro = new ResizeObserver(resize)
    ro.observe(canvasEl)

    const orbs = Array.from({ length: Math.max(6, Math.min(14, Math.floor(w / 100))) }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 10 + Math.random() * 40,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.8 + Math.random() * 1.6,
      drift: 0.12 + Math.random() * 0.25,
    }))

    let raf = 0
    let last = performance.now()
    let running = false

    function draw(now = performance.now()) {
      if (!running) return
      const dt = Math.min(32, now - last) / 16
      last = now
      ctx.clearRect(0, 0, w, h)
      orbs.forEach((o) => {
        o.phase += o.twinkleSpeed * dt * 0.016
        const twinkle = 0.5 + 0.5 * Math.sin(o.phase)
        const targetX = w / 2 + Math.cos(o.phase * 0.5) * (w * 0.35)
        const targetY = h / 2 + Math.sin(o.phase * 0.35) * (h * 0.35)
        o.x += (targetX - o.x) * 0.02 * dt + (Math.random() - 0.5) * o.drift * dt
        o.y += (targetY - o.y) * 0.02 * dt + (Math.random() - 0.5) * o.drift * dt
        ctx.beginPath()
        const rr = o.r * (0.85 + 0.35 * twinkle)
        const g = ctx.createRadialGradient(o.x, o.y, rr * 0.1, o.x, o.y, rr)
        g.addColorStop(0, `rgba(0,212,170,${0.25 + 0.15 * twinkle})`)
        g.addColorStop(0.5, `rgba(99,102,241,${0.1 + 0.1 * twinkle})`)
        g.addColorStop(1, `rgba(13,14,18,0)`)
        ctx.fillStyle = g
        ctx.arc(o.x, o.y, rr, 0, Math.PI * 2)
        ctx.fill()
      })
      raf = requestAnimationFrame(draw)
    }
    function start() { if (running) return; running = true; last = performance.now(); draw() }
    function stop() { running = false; cancelAnimationFrame(raf) }

    function onVisibility() { if (document.hidden) stop(); else start() }
    document.addEventListener('visibilitychange', onVisibility)

    start()

    return () => {
      stop()
      ro.disconnect()
    }
  }, [canvasRef])
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  useOrbs(canvasRef)
  const t = useT()
  const { showToast } = useToast()

  return (
    <section className="relative py-16 sm:py-20 lg:py-32 overflow-x-hidden" id="hero">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen opacity-80" />

      {/* Decorative gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl animate-float" aria-hidden="true" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl animate-float-slow" aria-hidden="true" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="inline-flex items-center gap-2 text-sm text-indigo-300 rounded-full px-4 py-1.5 glass mb-8"
        >
          <span aria-hidden="true">⚡</span>
          <span>{t('hero.badge')}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight md:leading-none mb-6 tracking-tight text-shimmer"
        >
          {t('hero.title')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="https://t.me/nazarka_ceo"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => showToast(t('hero.telegramToast'), 'info')}
            className="rounded-xl px-5 sm:px-7 py-3.5 bg-gradient-to-br from-indigo-600 to-cyan-500 text-black font-semibold shadow-lg shadow-indigo-500/25 transition-all hover:opacity-90 hover:scale-[1.02]"
          >
            {t('hero.ctaPrimary')}
          </a>
          <a
            href="#projects"
            className="rounded-xl px-5 sm:px-7 py-3.5 border border-white/10 hover:border-cyan-500/50 hover:bg-white/5 text-white transition-all"
          >
            {t('hero.ctaSecondary')}
          </a>
        </motion.div>
      </div>
    </section>
  )
}