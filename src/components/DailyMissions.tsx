import { motion } from 'framer-motion'
import { missionRewardToGameReward } from '../lib/dailyMissions'
import { useGameStore } from '../store/gameStore'
import type { DailyMission } from '../types'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import RewardPills from './ui/RewardPills'
import SectionTitle from './ui/SectionTitle'

interface MissionGroupProps {
  missions: DailyMission[]
  title: string
  subtitle: string
  onClaim: (missionId: string) => void
}

function MissionGroup({ missions, title, subtitle, onClaim }: MissionGroupProps) {
  const claimedCount = missions.filter((mission) => mission.claimed).length
  const readyCount = missions.filter((mission) => mission.completed && !mission.claimed).length

  return (
    <details className="quest-accordion" open>
      <summary className="quest-section-heading">
        <div>
          <strong>{title}</strong>
          <span>{subtitle}</span>
        </div>
        <em>
          {readyCount > 0 ? `${readyCount} prête${readyCount > 1 ? 's' : ''}` : `${claimedCount}/${missions.length}`}
        </em>
      </summary>

      <div className="mission-list">
        {missions.map((mission, index) => {
          const canClaim = mission.completed && !mission.claimed

          return (
            <motion.article
              className={`mission-card ${title.includes('hebdomadaires') ? 'weekly-mission-card' : ''} ${
                mission.completed ? 'is-complete' : ''
              } ${mission.claimed ? 'is-claimed' : ''}`}
              key={mission.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.06 }}
            >
              <div className="mission-top">
                <span className="mission-medal">
                  <GameIcon variant={mission.claimed ? 'trophy' : 'spark'} size="sm" />
                </span>
                <div>
                  <h3>{mission.label}</h3>
                  <p>
                    {mission.progress.toLocaleString('fr-FR')}/{mission.target.toLocaleString('fr-FR')}
                  </p>
                </div>
              </div>

              <RewardPills reward={missionRewardToGameReward(mission.reward)} />
              <ProgressBar value={mission.progress} max={mission.target} label={`Progression ${mission.label}`} />

              <motion.button
                className="secondary-button claim-button"
                type="button"
                onClick={() => onClaim(mission.id)}
                disabled={!canClaim}
                whileHover={canClaim ? { scale: 1.03 } : undefined}
                whileTap={canClaim ? { scale: 0.96 } : undefined}
              >
                {mission.claimed ? 'Récupérée' : canClaim ? 'Récupérer' : 'En cours...'}
              </motion.button>
            </motion.article>
          )
        })}
      </div>
    </details>
  )
}

export default function DailyMissions() {
  const missions = useGameStore((state) => state.dailyMissions)
  const weeklyMissions = useGameStore((state) => state.weeklyMissions)
  const claimDailyMission = useGameStore((state) => state.claimDailyMission)
  const claimWeeklyMission = useGameStore((state) => state.claimWeeklyMission)
  const completedCount = missions.filter((mission) => mission.claimed).length
  const weeklyCompletedCount = weeklyMissions.filter((mission) => mission.claimed).length

  return (
    <GameCard className="quest-board" variant="quest">
      <SectionTitle
        eyebrow={`${completedCount}/3 journalières · ${weeklyCompletedCount}/3 hebdomadaires`}
        title="Quêtes"
        icon={<GameIcon variant="quest" size="md" />}
      />

      <MissionGroup
        missions={missions}
        title="Quêtes du jour"
        subtitle="3 tirées au sort chaque jour à minuit"
        onClaim={claimDailyMission}
      />

      <MissionGroup
        missions={weeklyMissions}
        title="Quêtes hebdomadaires"
        subtitle="3 objectifs longs tirés au sort chaque semaine"
        onClaim={claimWeeklyMission}
      />
    </GameCard>
  )
}
