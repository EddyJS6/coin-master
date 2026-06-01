import { motion } from 'framer-motion'
import { getLocalDateKey, getMsUntilNextLocalDay } from '../lib/dailyMissions'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import SectionTitle from './ui/SectionTitle'

interface DailyChestProps {
  now: number
}

function formatDuration(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000))
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return `${hours}h ${minutes.toString().padStart(2, '0')}m ${seconds
    .toString()
    .padStart(2, '0')}s`
}

export default function DailyChest({ now }: DailyChestProps) {
  const lastDailyChestClaimAt = useGameStore((state) => state.lastDailyChestClaimAt)
  const claimDailyChest = useGameStore((state) => state.claimDailyChest)
  const claimedToday =
    lastDailyChestClaimAt !== null && getLocalDateKey(lastDailyChestClaimAt) === getLocalDateKey(now)
  const remaining = formatDuration(getMsUntilNextLocalDay(now))

  return (
    <GameCard className="daily-chest compact-panel" variant="treasure">
      <SectionTitle
        eyebrow={claimedToday ? `Retour dans ${remaining}` : 'Disponible'}
        title="Coffre du jour"
        icon={<GameIcon variant={claimedToday ? 'clock' : 'chest'} size="md" />}
      />

      <motion.div
        className={`big-chest ${claimedToday ? 'is-claimed' : ''}`}
        animate={claimedToday ? { y: 0 } : { y: [0, -8, 0] }}
        transition={{ duration: 2.2, repeat: claimedToday ? 0 : Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <GameIcon variant="chest" size="xl" />
      </motion.div>

      <button
        className="secondary-button wide-button treasure-button"
        type="button"
        onClick={claimDailyChest}
        disabled={claimedToday}
      >
        {claimedToday ? 'Déjà récupéré' : 'Récupérer le coffre'}
      </button>
    </GameCard>
  )
}
