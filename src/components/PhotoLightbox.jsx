import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function PhotoLightbox({ photos, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0
  const photo = isOpen ? photos[activeIndex] : null

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length)
      if (event.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate])

  return (
    <AnimatePresence>
      {isOpen && photo && (
        <motion.div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph: ${photo.caption}`}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
        >
          <motion.div
            key={photo.id}
            className="lightbox-polaroid"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, scale: 0.86, rotate: -3, y: 18 }}
            animate={{ opacity: 1, scale: 1, rotate: -1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, rotate: 2, y: 14 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={onClose}
              aria-label="Close photograph"
            >
              <X size={20} strokeWidth={2} />
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-nav--prev"
              onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photograph"
            >
              <ChevronLeft size={22} strokeWidth={2} />
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-nav--next"
              onClick={() => onNavigate((activeIndex + 1) % photos.length)}
              aria-label="Next photograph"
            >
              <ChevronRight size={22} strokeWidth={2} />
            </button>

            <div className="lightbox-img-frame">
              <img src={photo.src} alt={photo.alt} />
            </div>

            <p className="lightbox-caption">{photo.caption}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
