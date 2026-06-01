import { motion } from 'framer-motion'
import {
  getChapterProgress,
  getChapterQuestDefinition,
  getClaimableChapterQuestDefinitions,
  isChapterQuestComplete,
} from '../lib/chapterQuests'
import { getRewardLabel } from '../lib/rewards'
import { useGameStore } from '../store/gameStore'
import ProgressBar from './ui/ProgressBar'

export default function ChapterQuestPanel() {
  const villageLevel = useGameStore((state) => state.villageLevel)
  const chapterQuests = useGameStore((state) => state.chapterQuests)
  const claimChapterQuestReward = useGameStore((state) => state.claimChapterQuestReward)
  const activeDefinition = getChapterQuestDefinition(villageLevel)
  const claimableDefinitions = getClaimableChapterQuestDefinitions(chapterQuests)
  const displayDefinition = claimableDefinitions[0] ?? activeDefinition
  const isClaimableOldChapter = displayDefinition.id !== activeDefinition.id
  const complete = isChapterQuestComplete(chapterQuests, displayDefinition)
  const claimed = chapterQuests.claimedChapterIds.includes(displayDefinition.id)
  const ready = complete && !claimed
  const totalProgress = displayDefinition.objectives.reduce(
    (total, objective) =>
      total + Math.min(objective.target, getChapterProgress(chapterQuests, displayDefinition, objective.id)),
    0,
  )
  const totalTarget = displayDefinition.objectives.reduce((total, objective) => total + objective.target, 0)

  return (
    <section className={`chapter-quest-panel ${displayDefinition.skinClass}`}>
      <div className="chapter-quest-head">
        <div className="chapter-quest-icon" aria-hidden="true">
          {displayDefinition.icon}
        </div>
        <div>
          <p className="eyebrow">{isClaimableOldChapter ? 'Chapitre prêt' : `Chapitre ${displayDefinition.subtitle}`}</p>
          <h3>{displayDefinition.title}</h3>
          <span>{displayDefinition.narration}</span>
        </div>
        <motion.button
          className="secondary-button chapter-claim-button"
          type="button"
          onClick={() => claimChapterQuestReward(displayDefinition.id)}
          disabled={!ready}
          whileHover={ready ? { scale: 1.03, y: -2 } : undefined}
          whileTap={ready ? { scale: 0.96 } : undefined}
        >
          {claimed ? 'Réclamé' : ready ? 'Réclamer' : 'En cours'}
        </motion.button>
      </div>

      <div className="chapter-quest-story">
        <div>
          <span>Récompense finale</span>
          <strong>{getRewardLabel(displayDefinition.reward, villageLevel)}</strong>
        </div>
        <ProgressBar value={totalProgress} max={totalTarget} label="Progression du chapitre" />
      </div>

      <div className="chapter-objective-grid">
        {displayDefinition.objectives.map((objective, index) => {
          const progress = getChapterProgress(chapterQuests, displayDefinition, objective.id)
          const objectiveReady = progress >= objective.target

          return (
            <motion.article
              className={`chapter-objective ${objectiveReady ? 'is-done' : ''}`}
              key={objective.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              <div>
                <strong>{objective.label}</strong>
                <span>
                  {Math.min(progress, objective.target).toLocaleString('fr-FR')} /{' '}
                  {objective.target.toLocaleString('fr-FR')}
                </span>
              </div>
              <ProgressBar value={progress} max={objective.target} label={objective.label} />
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
