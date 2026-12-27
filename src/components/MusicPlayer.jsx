import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { createMusicBoxController } from '../utils/paperSound'

/**
 * Custom audio drop-in path: place any MP3 at
 * public/assets/audio/birthday-song.mp3 and it will automatically be used.
 * Otherwise, a gentle synthesized birthday music-box melody plays when pressed.
 * Never autoplays.
 */
const CUSTOM_AUDIO_SRC = '/assets/audio/birthday-song.mp3'

export default function MusicPlayer({
  currentPage,
  onNavigatePage,
  soundEnabled,
  onToggleSound
}) {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const [toast, setToast] = useState('')
  const audioRef = useRef(null)
  const musicBoxRef = useRef(null)
  const usingFallbackRef = useRef(false)
  const toastTimerRef = useRef(null)

  const showToast = (message) => {
    setToast(message)
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2600)
  }

  useEffect(() => {
    musicBoxRef.current = createMusicBoxController()
    return () => {
      musicBoxRef.current?.stop()
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  const stopMusic = () => {
    audioRef.current?.pause()
    musicBoxRef.current?.stop()
    setIsMusicPlaying(false)
  }

  const toggleMusic = async () => {
    if (isMusicPlaying) {
      stopMusic()
      return
    }

    if (usingFallbackRef.current) {
      musicBoxRef.current?.start()
      setIsMusicPlaying(true)
      return
    }

    try {
      const audio = audioRef.current
      if (audio) {
        await audio.play()
        setIsMusicPlaying(true)
        return
      }
    } catch {
      // Custom MP3 not present or blocked; smoothly fall back to gentle music box
      usingFallbackRef.current = true
    }

    musicBoxRef.current?.start()
    setIsMusicPlaying(true)
    showToast('Playing gentle birthday music box')
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={CUSTOM_AUDIO_SRC}
        loop
        preload="none"
        onError={() => {
          usingFallbackRef.current = true
        }}
      />

      <nav className="floating-controls" aria-label="Scrapbook navigation and audio controls">
        <button
          type="button"
          className={`page-nav-btn ${currentPage === 'cover' ? 'active' : ''}`}
          onClick={() => onNavigatePage('cover')}
          aria-current={currentPage === 'cover' ? 'page' : undefined}
          aria-label="Go to scrapbook cover"
        >
          <span className="page-nav-dot" aria-hidden="true" />
          <span>Cover</span>
        </button>

        <button
          type="button"
          className={`page-nav-btn ${currentPage === 'letter' ? 'active' : ''}`}
          onClick={() => onNavigatePage('letter')}
          aria-current={currentPage === 'letter' ? 'page' : undefined}
          aria-label="Go to birthday letter"
        >
          <span className="page-nav-dot" aria-hidden="true" />
          <span>Letter</span>
        </button>

        <span className="controls-divider" aria-hidden="true" />

        <button
          type="button"
          className={`mini-icon-btn ${isMusicPlaying ? 'is-on' : ''}`}
          onClick={toggleMusic}
          aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
          aria-pressed={isMusicPlaying}
          title={isMusicPlaying ? 'Pause music' : 'Play music'}
        >
          {isMusicPlaying ? <Pause size={14} strokeWidth={2.2} /> : <Play size={14} strokeWidth={2.2} />}
          <span className="btn-text-label">{isMusicPlaying ? 'Pause' : 'Music'}</span>
        </button>

        <button
          type="button"
          className={`mini-icon-btn ${soundEnabled ? 'is-on' : ''}`}
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Turn paper sounds off' : 'Turn paper sounds on'}
          aria-pressed={soundEnabled}
          title={soundEnabled ? 'Paper sound on' : 'Paper sound off'}
        >
          {soundEnabled ? <Volume2 size={14} strokeWidth={2} /> : <VolumeX size={14} strokeWidth={2} />}
          <span className="btn-text-label">{soundEnabled ? 'SFX' : 'Mute'}</span>
        </button>
      </nav>

      {toast && (
        <div className="audio-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  )
}
