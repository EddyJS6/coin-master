import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import musicTrack from '../../The_Gilded_Spin.mp3'
import { useGameStore } from '../store/gameStore'
import GameIcon from './ui/GameIcon'

export default function AudioControls() {
  const musicEnabled = useGameStore((state) => state.musicEnabled)
  const soundEnabled = useGameStore((state) => state.soundEnabled)
  const toggleMusic = useGameStore((state) => state.toggleMusic)
  const toggleSound = useGameStore((state) => state.toggleSound)
  const musicRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const music = musicRef.current

    if (!music) {
      return
    }

    music.volume = 0.34
    music.loop = true

    if (!musicEnabled) {
      music.pause()
      return
    }

    const playMusic = () => {
      void music.play().catch(() => undefined)
    }

    playMusic()
    window.addEventListener('pointerdown', playMusic, { once: true })
    window.addEventListener('keydown', playMusic, { once: true })

    return () => {
      window.removeEventListener('pointerdown', playMusic)
      window.removeEventListener('keydown', playMusic)
    }
  }, [musicEnabled])

  return (
    <div className="audio-controls" aria-label="Contrôles audio">
      <audio ref={musicRef} src={musicTrack} preload="auto" />
      <motion.button
        className={`audio-toggle ${musicEnabled ? 'is-active' : ''}`}
        type="button"
        onClick={toggleMusic}
        aria-pressed={musicEnabled}
        aria-label={musicEnabled ? 'Couper la musique' : 'Activer la musique'}
        title={musicEnabled ? 'Couper la musique' : 'Activer la musique'}
        whileHover={{ y: -2, scale: 1.04 }}
        whileTap={{ scale: 0.92 }}
      >
        <GameIcon variant={musicEnabled ? 'music' : 'muted'} size="sm" />
      </motion.button>
      <motion.button
        className={`audio-toggle ${soundEnabled ? 'is-active' : ''}`}
        type="button"
        onClick={toggleSound}
        aria-pressed={soundEnabled}
        aria-label={soundEnabled ? 'Couper les sons' : 'Activer les sons'}
        title={soundEnabled ? 'Couper les sons' : 'Activer les sons'}
        whileHover={{ y: -2, scale: 1.04 }}
        whileTap={{ scale: 0.92 }}
      >
        <GameIcon variant={soundEnabled ? 'sound' : 'muted'} size="sm" />
      </motion.button>
    </div>
  )
}
