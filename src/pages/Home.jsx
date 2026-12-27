import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import ScrapbookCover from '../components/ScrapbookCover'
import BirthdayLetter from '../components/BirthdayLetter'
import EnvelopeTransition from '../components/EnvelopeTransition'
import PhotoLightbox from '../components/PhotoLightbox'
import MusicPlayer from '../components/MusicPlayer'
import { POLAROID_PHOTOS } from '../components/PolaroidGallery'
import { playPaperRustle } from '../utils/paperSound'

export default function Home() {
  const [currentPage, setCurrentPage] = useState('cover')
  const [isOpeningEnvelope, setIsOpeningEnvelope] = useState(false)
  const [activePhotoIndex, setActivePhotoIndex] = useState(null)
  const [soundEnabled, setSoundEnabled] = useState(false)

  const handleOpenLetter = useCallback(() => {
    if (soundEnabled) playPaperRustle(0.5)
    setIsOpeningEnvelope(true)
  }, [soundEnabled])

  const handleEnvelopeComplete = useCallback(() => {
    setIsOpeningEnvelope(false)
    setCurrentPage('letter')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const handleNavigatePage = useCallback(
    (page) => {
      if (page === currentPage) return
      if (soundEnabled) playPaperRustle(0.32)
      setCurrentPage(page)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [currentPage, soundEnabled]
  )

  const handleSelectPhoto = useCallback(
    (index) => {
      if (soundEnabled) playPaperRustle(0.22)
      setActivePhotoIndex(index)
    },
    [soundEnabled]
  )

  return (
    <main className="scrapbook-app">
      <MusicPlayer
        currentPage={currentPage}
        onNavigatePage={handleNavigatePage}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
      />

      <AnimatePresence mode="wait">
        {currentPage === 'cover' ? (
          <ScrapbookCover
            key="cover"
            onOpenLetter={handleOpenLetter}
            onSelectPhoto={handleSelectPhoto}
          />
        ) : (
          <BirthdayLetter
            key="letter"
            onBackToCover={() => handleNavigatePage('cover')}
          />
        )}
      </AnimatePresence>

      <EnvelopeTransition
        isOpen={isOpeningEnvelope}
        onComplete={handleEnvelopeComplete}
      />

      <PhotoLightbox
        photos={POLAROID_PHOTOS}
        activeIndex={activePhotoIndex}
        onClose={() => setActivePhotoIndex(null)}
        onNavigate={setActivePhotoIndex}
      />
    </main>
  )
}
