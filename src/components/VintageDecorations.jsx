import { motion } from 'framer-motion'

export function BerriesBranchDecoration({ parallaxX = 0, parallaxY = 0 }) {
  return (
    <motion.img
      src="/assets/decorations/berries-branch.png"
      alt=""
      aria-hidden="true"
      className="cover-berries"
      initial={{ opacity: 0, x: -16, y: -12 }}
      animate={{
        opacity: 1,
        x: parallaxX * 0.6,
        y: parallaxY * 0.5
      }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

export function PolkaDotScrap() {
  return (
    <div className="polka-scrap-wrapper" aria-hidden="true">
      <div className="polka-scrap-shadow">
        <div className="polka-scrap" />
      </div>
    </div>
  )
}

export function RibbonBowDecoration() {
  return (
    <motion.img
      src="/assets/decorations/ribbon-bow.png"
      alt=""
      aria-hidden="true"
      className="collage-bow"
      initial={{ opacity: 0, scale: 0.85, rotate: -10 }}
      animate={{ opacity: 1, scale: 1, rotate: -4 }}
      whileHover={{ rotate: 4, scale: 1.06 }}
      transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

export function PressedFlowerDecoration() {
  return (
    <motion.img
      src="/assets/decorations/pressed-flower-tape.png"
      alt=""
      aria-hidden="true"
      className="collage-flower"
      initial={{ opacity: 0, y: 14, rotate: -4 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

export function DateStampDecoration() {
  return (
    <motion.div
      className="date-stamp"
      aria-label="Birthday date: December 28"
      initial={{ opacity: 0, y: -12, rotate: 9 }}
      animate={{ opacity: 1, y: 0, rotate: 5 }}
      whileHover={{ rotate: 1, scale: 1.05 }}
      transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="date-stamp-tape" aria-hidden="true" />
      <span className="date-stamp-month">DECEMBER</span>
      <span className="date-stamp-day">28</span>
    </motion.div>
  )
}

export function DiamondAccents() {
  return (
    <>
      <span className="collage-diamond collage-diamond--left" aria-hidden="true" />
      <span className="collage-diamond collage-diamond--right" aria-hidden="true" />
    </>
  )
}

export function LetterLeftCollage() {
  return (
    <motion.img
      src="/assets/decorations/left-botanical-collage.png"
      alt=""
      aria-hidden="true"
      className="letter-left-collage"
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

export function CornerFlourishDecoration() {
  return (
    <motion.img
      src="/assets/decorations/corner-flourish.png"
      alt=""
      aria-hidden="true"
      className="letter-flourish"
      initial={{ opacity: 0, x: 14 }}
      animate={{ opacity: 0.94, x: 0 }}
      transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

export function QuillInkWatchDecoration() {
  return (
    <motion.img
      src="/assets/decorations/quill-ink-watch.png"
      alt=""
      aria-hidden="true"
      className="letter-quill-watch"
      initial={{ opacity: 0, y: 20, x: 16 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}

export function PushpinDecoration() {
  return (
    <motion.img
      src="/assets/decorations/pushpin.png"
      alt=""
      aria-hidden="true"
      className="letter-pushpin"
      initial={{ opacity: 0, y: -18, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
    />
  )
}
