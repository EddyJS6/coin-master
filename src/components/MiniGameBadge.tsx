import { motion } from 'framer-motion'
import { getMiniGameTimeRemaining } from '../lib/minigames'
import { useGameStore } from '../store/gameStore'
import GameIcon from './ui/GameIcon'

interface MiniGameBadgeProps {
  now: number
  onOpen: () => void
}

function formatMiniGameTime(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000))
  const days = Math.floor(totalSeconds / 86_400)
  const hours = Math.floor((totalSeconds % 86_400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)

  if (days > 0) {
    return `${days}j ${hours}h`
  }

  return `${hours}h ${minutes.toString().padStart(2, '0')}m`
}

export default function MiniGameBadge({ now, onOpen }: MiniGameBadgeProps) {
  const activeMiniGame = useGameStore((state) => state.activeMiniGame)

  if (!activeMiniGame) {
    return null
  }

  const totalDarts = activeMiniGame.freeDarts + activeMiniGame.bonusDarts
  const isGemMine = activeMiniGame.eventId === 'gem-mine'

  return (
    <motion.button
      className="mini-game-badge"
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, x: -24, scale: 0.88 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      whileHover={{ x: 4, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      aria-label={`Ouvrir ${activeMiniGame.name}`}
    >
      <span className="mini-game-badge-icon" aria-hidden="true">
        <span>{isGemMine ? '\u{1f48e}' : '🎈'}</span>
        <GameIcon variant={isGemMine ? 'pickaxe' : 'dart'} size="sm" />
      </span>
      <span className="mini-game-badge-copy">
        <strong>{activeMiniGame.name}</strong>
        <em>{formatMiniGameTime(getMiniGameTimeRemaining(activeMiniGame, now))}</em>
      </span>
      <span className="mini-game-badge-count">{totalDarts}</span>
    </motion.button>
  )
}
