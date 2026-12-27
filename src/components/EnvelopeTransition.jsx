import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function EnvelopeTransition({ isOpen, onComplete }) {
  useEffect(() => {
    if (!isOpen) return undefined
    const timer = window.setTimeout(() => {
      onComplete()
    }, 1550)
    return () => window.clearTimeout(timer)
  }, [isOpen, onComplete])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="envelope-overlay"
          role="status"
          aria-live="polite"
          aria-label="Opening your birthday letter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <motion.div
            className="envelope-scene"
            initial={{ scale: 0.86, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 1.08, y: -16, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="envelope-body" aria-hidden="true" />

            {/* Rising cream letter */}
            <motion.div
              className="envelope-letter-card"
              aria-hidden="true"
              initial={{ y: '0%' }}
              animate={{ y: '-115%' }}
              transition={{ delay: 0.62, duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="envelope-letter-preview">To my Chris,</span>
              <span className="envelope-letter-sub">December 28</span>
            </motion.div>

            {/* Front side & bottom folds */}
            <div className="envelope-folds" aria-hidden="true">
              <div className="envelope-fold-left" />
              <div className="envelope-fold-right" />
              <div className="envelope-fold-bottom" />
            </div>

            {/* Opening top flap */}
            <motion.div
              className="envelope-flap"
              aria-hidden="true"
              initial={{ rotateX: 0 }}
              animate={{ rotateX: -178 }}
              transition={{ delay: 0.28, duration: 0.52, ease: [0.42, 0, 0.2, 1] }}
              style={{ zIndex: 5, backfaceVisibility: 'hidden' }}
            />

            {/* Wax seal breaks & fades as flap lifts */}
            <motion.div
              className="envelope-wax-seal"
              aria-hidden="true"
              initial={{ scale: 1, opacity: 1 }}
              animate={{ scale: 1.18, opacity: 0 }}
              transition={{ delay: 0.18, duration: 0.24, ease: 'easeOut' }}
            >
              C
            </motion.div>

            <motion.p
              className="envelope-caption"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.35 }}
            >
              Unfolding your letter&hellip;
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
