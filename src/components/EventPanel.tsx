import { motion } from 'framer-motion'
import { eventDefinitions, getEventDefinition } from '../lib/events'
import { getRewardLabel } from '../lib/rewards'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import SectionTitle from './ui/SectionTitle'

interface EventPanelProps {
  now: number
}

function formatEventTime(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export default function EventPanel({ now }: EventPanelProps) {
  const activeEvent = useGameStore((state) => state.activeEvent)
  const claimEventMilestone = useGameStore((state) => state.claimEventMilestone)
  const activeDefinition = getEventDefinition(activeEvent.eventId)
  const remaining = formatEventTime(activeEvent.endsAt - now)
  const finalMilestone = activeDefinition.milestones[activeDefinition.milestones.length - 1]

  return (
    <GameCard className="event-panel" variant="event">
      <SectionTitle
        eyebrow={`Rotation horaire · ${remaining}`}
        title="Évènements"
        icon={<GameIcon variant="event" size="md" />}
        aside={
          <motion.strong className="event-points" animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 1.4, repeat: Infinity }}>
            <GameIcon variant="lightning" size="sm" />
            {activeEvent.points} pts
          </motion.strong>
        }
      />

      <div className="event-roster">
        {eventDefinitions.map((definition) => {
          const isActive = definition.id === activeEvent.eventId

          return (
            <article className={`event-roster-card ${definition.tone} ${isActive ? 'is-active' : 'is-inactive'}`} key={definition.id}>
              <span aria-hidden="true">{definition.icon}</span>
              <div>
                <h3>{definition.name}</h3>
                <p>{definition.description}</p>
              </div>
              <strong>{isActive ? 'Actif' : 'Inactif'}</strong>
            </article>
          )
        })}
      </div>

      <div className={`event-active-card ${activeDefinition.tone}`}>
        <div>
          <p className="eyebrow">Évènement actif</p>
          <h3>{activeDefinition.name}</h3>
          <p>{activeDefinition.description}</p>
        </div>
        <ProgressBar
          value={activeEvent.points}
          max={finalMilestone.points}
          label={`Progression totale ${activeDefinition.name}`}
          className="event-progress"
        />
      </div>

      <div className="milestone-list">
        {activeDefinition.milestones.map((milestone, index) => {
          const reached = activeEvent.points >= milestone.points
          const claimed = activeEvent.claimedMilestones.includes(milestone.points)

          return (
            <motion.article
              className={`milestone-card ${reached ? 'is-reached' : ''} ${claimed ? 'is-claimed' : ''}`}
              key={milestone.points}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <span className="milestone-token">
                <GameIcon variant="trophy" size="sm" />
              </span>
              <div>
                <h3>{milestone.points} points</h3>
                <p>{getRewardLabel(milestone.reward)}</p>
              </div>
              <ProgressBar
                value={activeEvent.points}
                max={milestone.points}
                label={`Progression palier ${milestone.points}`}
              />
              <motion.button
                className="secondary-button claim-button"
                type="button"
                onClick={() => claimEventMilestone(milestone.points)}
                disabled={!reached || claimed}
                whileHover={reached && !claimed ? { scale: 1.03 } : undefined}
                whileTap={reached && !claimed ? { scale: 0.96 } : undefined}
              >
                {claimed ? 'Récupéré' : reached ? 'Récupérer' : 'Verrouillé'}
              </motion.button>
            </motion.article>
          )
        })}
      </div>
    </GameCard>
  )
}
