import { useState } from 'react'
import { motion } from 'framer-motion'
import PolaroidGallery from './PolaroidGallery'
import {
  BerriesBranchDecoration,
  DateStampDecoration,
  DiamondAccents,
  PolkaDotScrap,
  PressedFlowerDecoration,
  RibbonBowDecoration
} from './VintageDecorations'

export default function ScrapbookCover({ onOpenLetter, onSelectPhoto }) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 })

  const handleMouseMove = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    setParallax({ x: nx * 16, y: ny * 12 })
  }

  return (
    <motion.section
      className="cover-page"
      aria-label="Scrapbook Cover"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <BerriesBranchDecoration parallaxX={parallax.x} parallaxY={parallax.y} />
      <PolkaDotScrap />

      <div className="cover-layout">
        {/* Left column — Typography & CTA */}
        <div className="cover-copy">
          <motion.p
            className="cover-eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            A Little Book of Love
          </motion.p>

          <motion.h1
            className="cover-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>HAPPY</span>
            <span>BIRTHDAY,</span>
            <span>CHRISJIJI!</span>
          </motion.h1>

          <motion.p
            className="cover-intro"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
          >
            A digital letter for my cutie squeeshyyy littleee girllll&lt;3!
            <span className="cover-intro-note">
              (since you&apos;re so faaaarr away rn)
            </span>
          </motion.p>

          <motion.div
            className="cta-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
          >
            <button
              type="button"
              className="cta-envelope-btn"
              onClick={onOpenLetter}
              aria-label="Click to open your birthday letter"
            >
              <img
                src="/assets/decorations/mini-envelope.png"
                alt=""
                aria-hidden="true"
                className="cta-mini-envelope"
              />
              <span className="cta-pill">
                <span className="cta-label">Click to Open</span>
              </span>
            </button>
          </motion.div>

          <motion.p
            className="cta-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.52 }}
          >
            Tap any polaroid to look closer
          </motion.p>
        </div>

        {/* Right column — Torn-paper collage & Polaroid photographs */}
        <motion.div
          className="collage-stage"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="torn-sheet-under" aria-hidden="true" />
          <div className="torn-sheet-golden-wrap" aria-hidden="true">
            <div className="torn-sheet-golden-edge">
              <div className="torn-sheet-golden" />
            </div>
          </div>

          <DiamondAccents />
          <RibbonBowDecoration />
          <DateStampDecoration />
          <PolaroidGallery onSelectPhoto={onSelectPhoto} />
          <PressedFlowerDecoration />
        </motion.div>
      </div>
    </motion.section>
  )
}
