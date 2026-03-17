import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [show, setShow] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setShow(false)
            onComplete?.()
          }, 400)
          return 100
        }
        return prev + Math.random() * 8 + 2
      })
    }, 60)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="text-6xl font-black gradient-text font-orbitron" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              VM
            </div>
            <div className="text-xs tracking-[0.3em] text-slate-500 font-mono uppercase">
              Loading Portfolio
            </div>
          </motion.div>

          {/* Progress Bar */}
          <div className="w-60 h-0.5 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #00f5ff, #bf5af2)',
                boxShadow: '0 0 12px #00f5ff',
                width: `${Math.min(progress, 100)}%`,
              }}
              transition={{ ease: 'linear' }}
            />
          </div>

          {/* Counter */}
          <div className="font-mono text-neon-cyan text-sm" style={{ color: '#00f5ff' }}>
            {Math.min(Math.round(progress), 100)}%
          </div>

          {/* Decorative lines */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-full h-px opacity-10"
                style={{
                  top: `${(i + 1) * 16}%`,
                  background: 'linear-gradient(90deg, transparent, #00f5ff, transparent)',
                }}
                animate={{ opacity: [0.05, 0.2, 0.05] }}
                transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
