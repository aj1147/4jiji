import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import {
  CornerFlourishDecoration,
  LetterLeftCollage,
  PushpinDecoration,
  QuillInkWatchDecoration
} from './VintageDecorations'

export default function BirthdayLetter({ onBackToCover }) {
  return (
    <motion.section
      className="letter-page"
      aria-label="Personal birthday letter to Chrisjiji"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 16 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <LetterLeftCollage />
      <CornerFlourishDecoration />

      <div className="letter-stage">
        <div className="letter-postcard-bg" aria-hidden="true" />

        <motion.article
          className="letter-sheet"
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="letter-tape" aria-hidden="true" />
          <PushpinDecoration />

          <div className="letter-body">
            <motion.p
              className="letter-greeting"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              To my Chris,
            </motion.p>

            <motion.p
              className="letter-paragraph"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.35 }}
            >
              Happiest birthday to the most lovely girl I&apos;ve ever met. The
              person with the most sweetest smile.
            </motion.p>

            <motion.p
              className="letter-paragraph"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
            >
              Always be yourself jiji. Keep your pretty smile and do whatever
              makes you happy. I&apos;ll always cherish and support you as much as
              I can.
            </motion.p>

            <motion.p
              className="letter-paragraph letter-paragraph--highlight"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55 }}
            >
              You mean an awfull loooooot to me.
            </motion.p>

            <motion.p
              className="letter-closing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
            >
              <span className="letter-love-line">I love you</span>
              <span className="letter-always-line">and will always love you.</span>
            </motion.p>
          </div>
        </motion.article>

        <div className="letter-footer-nav">
          <button
            type="button"
            className="back-to-cover-btn"
            onClick={onBackToCover}
            aria-label="Back to scrapbook cover"
          >
            <ArrowLeft size={16} strokeWidth={2} />
            <span>Back to cover</span>
          </button>
        </div>
      </div>

      <QuillInkWatchDecoration />
    </motion.section>
  )
}
