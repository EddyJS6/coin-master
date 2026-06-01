import { SPIN_REGEN_INTERVAL_MS } from '../lib/gameLogic'
import { getFlashSpinRegenInterval } from '../lib/flashEvents'
import { getPrestigeSpinRegenInterval } from '../lib/prestige'
import { useGameStore } from '../store/gameStore'
import GameIcon from './ui/GameIcon'
import StatBadge from './ui/StatBadge'

interface HeaderStatsProps {
  now: number
}

function formatCountdown(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export default function HeaderStats({ now }: HeaderStatsProps) {
  const coins = useGameStore((state) => state.coins)
  const spins = useGameStore((state) => state.spins)
  const maxSpins = useGameStore((state) => state.maxSpins)
  const shields = useGameStore((state) => state.shields)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const chests = useGameStore((state) => state.chests)
  const lastSpinRegenAt = useGameStore((state) => state.lastSpinRegenAt)
  const prestige = useGameStore((state) => state.prestige)
  const activeFlashEvent = useGameStore((state) => state.activeFlashEvent)

  const isAtCap = spins >= maxSpins
  const extraSpins = Math.max(0, spins - maxSpins)
  const totalChests = Object.values(chests).reduce((total, quantity) => total + quantity, 0)
  const regenInterval = getFlashSpinRegenInterval(
    getPrestigeSpinRegenInterval(prestige, SPIN_REGEN_INTERVAL_MS),
    activeFlashEvent,
  )
  const nextSpinIn = isAtCap
    ? 'Cap atteint'
    : formatCountdown(regenInterval - (now - lastSpinRegenAt))

  return (
    <header className="app-header">
      <div className="brand-card">
        <GameIcon variant="castle" size="xl" className="brand-mark" />
        <div>
          <p className="eyebrow">Spin Kingdom Solo</p>
          <h1>Royaume Trésor</h1>
          <p className="brand-copy">Tours, quêtes, coffres et village d’aventure.</p>
        </div>
      </div>
      <dl className="stats-grid" aria-label="Statistiques du joueur">
        <StatBadge
          icon={<GameIcon variant="coin" size="sm" />}
          label="Pièces"
          value={coins.toLocaleString('fr-FR')}
          tone="tone-gold"
        />
        <StatBadge
          icon={<GameIcon variant="lightning" size="sm" />}
          label="Tours"
          value={`${Math.min(spins, maxSpins)}/${maxSpins}`}
          detail={extraSpins > 0 ? `+${extraSpins.toLocaleString('fr-FR')} bonus` : undefined}
          tone="tone-lime"
        />
        <StatBadge icon={<GameIcon variant="clock" size="sm" />} label="Prochain" value={nextSpinIn} tone="tone-sky" />
        <StatBadge icon={<GameIcon variant="shield" size="sm" />} label="Boucliers" value={`${shields}/3`} tone="tone-blue" />
        <StatBadge icon={<GameIcon variant="castle" size="sm" />} label="Village" value={`Niv. ${villageLevel}`} tone="tone-violet" />
        <StatBadge icon={<GameIcon variant="chest" size="sm" />} label="Coffres" value={`${totalChests}`} tone="tone-coral" />
      </dl>
    </header>
  )
}
