"use client"
import React, { useEffect, useState } from 'react'
import LoadingScreen from '../components/LoadingScreen'
import { motion, AnimatePresence } from 'framer-motion'

export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      <AnimatePresence>
        <motion.div
          key="content"
          initial={false}
          animate={{
            filter: isLoading ? 'blur(10px) scale(1.02)' : 'blur(0px) scale(1)',
            opacity: isLoading ? 0.6 : 1,
          }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  )
}