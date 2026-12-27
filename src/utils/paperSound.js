/**
 * Subtle Web Audio paper rustle and soft birthday music-box synthesis.
 * Sound effects stay OFF by default until the visitor opts in.
 */

let sharedCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return null
  if (!sharedCtx) {
    sharedCtx = new AudioCtx()
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {})
  }
  return sharedCtx
}

/**
 * Play a soft filtered-noise paper page turn / rustle sound.
 */
export function playPaperRustle(durationSec = 0.42) {
  const ctx = getAudioContext()
  if (!ctx) return

  const sampleRate = ctx.sampleRate
  const length = Math.floor(sampleRate * durationSec)
  const buffer = ctx.createBuffer(1, length, sampleRate)
  const data = buffer.getChannelData(0)

  for (let i = 0; i < length; i += 1) {
    const t = i / length
    const envelope = Math.sin(Math.PI * t) ** 1.4
    const crinkle = Math.random() * 0.55 + 0.45 * Math.sin(i * 0.014)
    data[i] = (Math.random() * 2 - 1) * envelope * crinkle * 0.16
  }

  const source = ctx.createBufferSource()
  source.buffer = buffer

  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(1600, ctx.currentTime)
  filter.frequency.exponentialRampToValueAtTime(3200, ctx.currentTime + durationSec * 0.7)
  filter.Q.value = 1.4

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.001, ctx.currentTime)
  gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + 0.06)
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec)

  source.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)
  source.start()
}

/**
 * Gentle nostalgic music-box loop fallback if no custom MP3 is placed
 * at /public/assets/audio/birthday-song.mp3.
 */
const LULLABY_NOTES = [
  [392.0, 0.55], // G4
  [392.0, 0.25], // G4
  [440.0, 0.8],  // A4
  [392.0, 0.8],  // G4
  [523.25, 0.8], // C5
  [493.88, 1.4], // B4
  [392.0, 0.55], // G4
  [392.0, 0.25], // G4
  [440.0, 0.8],  // A4
  [392.0, 0.8],  // G4
  [587.33, 0.8], // D5
  [523.25, 1.4], // C5
  [392.0, 0.55], // G4
  [392.0, 0.25], // G4
  [783.99, 0.8], // G5
  [659.25, 0.8], // E5
  [523.25, 0.8], // C5
  [493.88, 0.8], // B4
  [440.0, 1.2],  // A4
  [698.46, 0.55], // F5
  [698.46, 0.25], // F5
  [659.25, 0.8],  // E5
  [523.25, 0.8],  // C5
  [587.33, 0.8],  // D5
  [523.25, 1.8]   // C5
]

export function createMusicBoxController() {
  let timerId = null
  let playing = false
  let noteIndex = 0

  function scheduleNext() {
    if (!playing) return
    const ctx = getAudioContext()
    if (!ctx) return

    const [freq, dur] = LULLABY_NOTES[noteIndex % LULLABY_NOTES.length]
    noteIndex += 1

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const overtone = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    overtone.type = 'triangle'
    overtone.frequency.setValueAtTime(freq * 2, now)

    const overtoneGain = ctx.createGain()
    overtoneGain.gain.value = 0.14

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(0.055, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.9, dur * 1.45))

    osc.connect(gain)
    overtone.connect(overtoneGain)
    overtoneGain.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    overtone.start(now)
    osc.stop(now + Math.max(1.0, dur * 1.55))
    overtone.stop(now + Math.max(1.0, dur * 1.55))

    timerId = window.setTimeout(scheduleNext, dur * 680)
  }

  return {
    start() {
      if (playing) return
      playing = true
      scheduleNext()
    },
    stop() {
      playing = false
      if (timerId !== null) {
        window.clearTimeout(timerId)
        timerId = null
      }
    }
  }
}
