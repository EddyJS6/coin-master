import { motion } from 'framer-motion'
import { FLASH_EVENT_DURATION_MS, getFlashEventDefinition } from '../lib/flashEvents'
import { useGameStore } from '../store/gameStore'
import ProgressBar from './ui/ProgressBar'

interface FlashEventBubbleProps {
  now: number
}

function formatFlashTime(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export default function FlashEventBubble({ now }: FlashEventBubbleProps) {
  const activeFlashEvent = useGameStore((state) => state.activeFlashEvent)
  const definition = getFlashEventDefinition(activeFlashEvent.eventId)
  const remainingMs = Math.max(0, activeFlashEvent.endsAt - now)

  return (
    <motion.aside
      className={`flash-event-bubble ${definition.tone}`}
      aria-label={`Évènement éclair en cours : ${activeFlashEvent.name}`}
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <div className="flash-event-icon" aria-hidden="true">
        {activeFlashEvent.icon}
      </div>
      <div className="flash-event-copy">
        <span>Évènement éclair</span>
        <strong>{activeFlashEvent.name}</strong>
        <p>{activeFlashEvent.description}</p>
        <ProgressBar
          value={FLASH_EVENT_DURATION_MS - remainingMs}
          max={FLASH_EVENT_DURATION_MS}
          label={`Temps restant ${activeFlashEvent.name}`}
        />
      </div>
      <time>{formatFlashTime(remainingMs)}</time>
    </motion.aside>
  )
}
