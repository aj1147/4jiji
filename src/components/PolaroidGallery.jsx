import { motion } from 'framer-motion'

export const POLAROID_PHOTOS = [
  {
    id: 'photo-1',
    src: '/assets/photos/photo-1.png',
    alt: 'Chrisjiji smiling warmly in a terracotta embroidered outfit',
    caption: 'The sweetest smile',
    rotation: -8,
    hoverRotation: -2.5,
    delay: 0.18,
    className: 'polaroid-card--1'
  },
  {
    id: 'photo-2',
    src: '/assets/photos/photo-2.png',
    alt: 'Chrisjiji smiling outdoors beside green foliage',
    caption: 'Always shining bright',
    rotation: -0.5,
    hoverRotation: 2.5,
    delay: 0.3,
    className: 'polaroid-card--2'
  },
  {
    id: 'photo-3',
    src: '/assets/photos/photo-3.png',
    alt: 'Chrisjiji smiling outdoors in a black puff-sleeve top',
    caption: 'My favourite person <3',
    rotation: 8.5,
    hoverRotation: 3,
    delay: 0.42,
    className: 'polaroid-card--3'
  }
]

export default function PolaroidGallery({ onSelectPhoto }) {
  return (
    <div className="polaroid-gallery" role="list" aria-label="Birthday Polaroid photographs">
      {POLAROID_PHOTOS.map((photo, index) => (
        <motion.button
          key={photo.id}
          type="button"
          role="listitem"
          className={`polaroid-card ${photo.className}`}
          aria-label={`View enlarged photograph: ${photo.caption}`}
          onClick={() => onSelectPhoto(index)}
          initial={{
            opacity: 0,
            scale: 0.9,
            y: 18,
            rotate: photo.rotation - 3
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            rotate: photo.rotation
          }}
          whileHover={{
            scale: 1.06,
            y: -6,
            rotate: photo.hoverRotation,
            transition: { type: 'spring', stiffness: 280, damping: 20 }
          }}
          whileTap={{ scale: 0.98 }}
          transition={{
            duration: 0.65,
            delay: photo.delay,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          <div className="polaroid-photo-wrap">
            <img src={photo.src} alt={photo.alt} loading="eager" decoding="async" />
            <span className="polaroid-sheen" aria-hidden="true" />
          </div>
        </motion.button>
      ))}
    </div>
  )
}
