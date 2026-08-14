"use client"
import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useT } from './LocaleProvider'

type LoadingScreenProps = {
  isLoading: boolean
}

export default function LoadingScreen({ isLoading }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const rafRef = useRef<number>(0)
  const t = useT()

  useEffect(() => {
    if (!isLoading) return

    const start = performance.now()
    const DURATION = 1900

    const tick = (now: number) => {
      const elapsed = now - start
      const raw = Math.min(1, elapsed / DURATION)
      // Ease-out curve for a high-precision "loading" feel
      const eased = 1 - Math.pow(1 - raw, 3)
      setProgress(Math.round(eased * 100))
      if (raw < 1) {
        rafRef.current = requestAnimationFrame(tick)
      }
    }
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      setProgress(0)
    }
  }, [isLoading])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, filter: 'blur(16px)' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundImage: 'linear-gradient(to bottom right, #08090C, #0F1117, #08090C)',
            backdropFilter: 'blur(4px)',
          }}
        >
          {/* Cinematic background orbs */}
          <motion.div
            animate={{ scale: [1, 1.25, 1], opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 4, repeat: Infinity }}
            style={{
              position: 'absolute',
              top: '22%',
              right: '24%',
              width: 360,
              height: 360,
              background: 'radial-gradient(circle, rgba(34, 211, 238, 0.18), rgba(99, 102, 241, 0.18))',
              borderRadius: '9999px',
              filter: 'blur(110px)',
              pointerEvents: 'none',
            }}
          />
          <motion.div
            animate={{ scale: [1.25, 1, 1.25], opacity: [0.15, 0.35, 0.15] }}
            transition={{ duration: 5, repeat: Infinity }}
            style={{
              position: 'absolute',
              bottom: '24%',
              left: '24%',
              width: 360,
              height: 360,
              background: 'radial-gradient(circle, rgba(168, 85, 247, 0.18), rgba(236, 72, 153, 0.18))',
              borderRadius: '9999px',
              filter: 'blur(110px)',
              pointerEvents: 'none',
            }}
          />

          {/* Logo + rings */}
          <div style={{ position: 'relative', zIndex: 10, marginBottom: 56 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              style={{ textAlign: 'center', padding: '0 12px' }}
            >
              <span
                style={{
                  backgroundImage: 'linear-gradient(90deg, #06B6D4, #818CF8, #A855F7)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  fontSize: 'min(64px, 18vw)',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  lineHeight: 1,
                  fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                  filter: 'drop-shadow(0 0 20px rgba(99, 102, 241, 0.5))',
                }}
              >
                NS
              </span>
            </motion.div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                inset: '-38px -58px',
                border: '1px dashed rgba(148,163,184,0.18)',
                borderRadius: 28,
              }}
            />
          </div>

          {/* Status message */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            style={{
              color: '#94A3B8',
              fontSize: '12px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              marginBottom: 36,
              fontWeight: 600,
            }}
          >
            {t('loading.status')}
          </motion.p>

          {/* Progress track */}
          <div
            style={{
              position: 'relative',
              width: 'min(288px, 76vw)',
              height: 4,
              background: 'rgba(255, 255, 255, 0.08)',
              borderRadius: '9999px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <motion.div
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.2, ease: 'linear' }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #06B6D4, #818CF8, #A855F7)',
                borderRadius: '9999px',
                boxShadow: '0 0 18px rgba(99, 102, 241, 0.6)',
              }}
            />
          </div>

          {/* Percentage counter */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            style={{
              marginTop: 20,
              fontSize: '22px',
              fontWeight: 700,
              color: 'white',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              letterSpacing: '0.04em',
            }}
          >
            {progress}
            <span style={{ color: '#94A3B8', fontSize: '15px', marginLeft: 2 }}>%</span>
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}