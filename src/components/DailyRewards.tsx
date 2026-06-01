import { motion } from 'framer-motion'
import { DAILY_REWARD_DAYS, canClaimDailyReward, getDailyReward } from '../lib/dailyRewards'
import { getLocalDateKey } from '../lib/dailyMissions'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import RewardPills from './ui/RewardPills'
import SectionTitle from './ui/SectionTitle'

interface DailyRewardsProps {
  now: number
}

export default function DailyRewards({ now }: DailyRewardsProps) {
  const dailyReward = useGameStore((state) => state.dailyReward)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const claimDailyReward = useGameStore((state) => state.claimDailyReward)
  const todayKey = getLocalDateKey(now)
  const canClaim = canClaimDailyReward(dailyReward, todayKey)

  return (
    <GameCard className="daily-rewards-panel game-card-treasure">
      <SectionTitle
        eyebrow={canClaim ? 'Disponible maintenant' : 'Déjà récupéré'}
        title="Récompenses journalières"
        icon={<GameIcon variant="quest" size="md" />}
        aside={
          <motion.button
            className="secondary-button treasure-button"
            type="button"
            onClick={claimDailyReward}
            disabled={!canClaim}
            whileHover={canClaim ? { scale: 1.04 } : undefined}
            whileTap={canClaim ? { scale: 0.96 } : undefined}
          >
            <GameIcon variant="chest" size="sm" />
            Récupérer
          </motion.button>
        }
      />

      <div className="daily-reward-track">
        {Array.from({ length: DAILY_REWARD_DAYS }, (_, index) => {
          const day = index + 1
          const reward = getDailyReward(day, villageLevel)
          const isCurrent = dailyReward.day === day
          const isClaimedToday = !canClaim && isCurrent

          return (
            <motion.article
              className={`daily-reward-card ${isCurrent ? 'is-current' : ''} ${
                isClaimedToday ? 'is-claimed' : ''
              }`}
              key={day}
              whileHover={{ y: -4 }}
            >
              <span className="daily-reward-day">Jour {day}</span>
              <strong>{day === DAILY_REWARD_DAYS ? 'Grand coffre' : 'Bonus royal'}</strong>
              <RewardPills reward={reward} villageLevel={villageLevel} />
              {isCurrent ? <em>{canClaim ? 'À prendre' : 'Reviens demain'}</em> : null}
            </motion.article>
          )
        })}
      </div>
    </GameCard>
  )
}
