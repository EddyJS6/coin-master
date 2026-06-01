import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import {
  ACHIEVEMENTS_PER_CATEGORY,
  achievementCategories,
  getAchievements,
  getAchievementsByCategory,
} from '../lib/achievements'
import { getRewardLabel } from '../lib/rewards'
import { useGameStore } from '../store/gameStore'
import type { AchievementCategory } from '../types'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import SectionTitle from './ui/SectionTitle'

export default function Achievements() {
  const [selectedCategory, setSelectedCategory] = useState<AchievementCategory>('spins')
  const achievementStats = useGameStore((state) => state.achievementStats)
  const claimedAchievements = useGameStore((state) => state.claimedAchievements)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const claimAchievement = useGameStore((state) => state.claimAchievement)
  const claimAllAchievements = useGameStore((state) => state.claimAllAchievements)
  const achievements = useMemo(() => getAchievements(), [])
  const achievementsByCategory = useMemo(
    () => new Map(achievementCategories.map((category) => [category.id, getAchievementsByCategory(category.id)])),
    [],
  )
  const claimedAchievementSet = useMemo(() => new Set(claimedAchievements), [claimedAchievements])
  const categorySummaries = useMemo(
    () =>
      achievementCategories.map((category) => {
        const categoryAchievements = achievementsByCategory.get(category.id) ?? []
        let claimedCount = 0
        let readyCount = 0

        categoryAchievements.forEach((achievement) => {
          const claimed = claimedAchievementSet.has(achievement.id)

          if (claimed) {
            claimedCount += 1
          } else if (achievementStats[achievement.category] >= achievement.target) {
            readyCount += 1
          }
        })

        return {
          ...category,
          claimedCount,
          readyCount,
        }
      }),
    [achievementStats, achievementsByCategory, claimedAchievementSet],
  )
  const selectedAchievements = achievementsByCategory.get(selectedCategory) ?? []
  const selectedDefinition =
    achievementCategories.find((category) => category.id === selectedCategory) ?? achievementCategories[0]
  const totalClaimed = claimedAchievements.length
  const totalAchievements = achievements.length
  const totalReady = categorySummaries.reduce((total, category) => total + category.readyCount, 0)

  return (
    <GameCard className="achievements-panel game-card-treasure">
      <SectionTitle
        eyebrow={`${totalClaimed}/${totalAchievements} réclamés`}
        title="Succès permanents"
        icon={<GameIcon variant="trophy" size="md" />}
        aside={
          <div className="achievement-heading-actions">
            <span className="achievement-ready-pill">{totalReady} prêts</span>
            <motion.button
              className="secondary-button achievement-claim-all-button"
              type="button"
              onClick={claimAllAchievements}
              disabled={totalReady === 0}
              whileHover={totalReady > 0 ? { scale: 1.03 } : undefined}
              whileTap={totalReady > 0 ? { scale: 0.96 } : undefined}
            >
              <GameIcon variant="chest" size="sm" />
              Réclamer tout
            </motion.button>
          </div>
        }
      />

      <div className="achievement-category-grid" aria-label="Catégories de succès">
        {categorySummaries.map((category) => {
          const isActive = selectedCategory === category.id

          return (
            <motion.button
              className={`achievement-category ${isActive ? 'is-active' : ''}`}
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="achievement-category-icon">{category.icon}</span>
              <strong>{category.shortLabel}</strong>
              <small>
                {category.claimedCount}/{ACHIEVEMENTS_PER_CATEGORY}
                {category.readyCount > 0 ? ` • ${category.readyCount} prêt${category.readyCount > 1 ? 's' : ''}` : ''}
              </small>
            </motion.button>
          )
        })}
      </div>

      <div className="achievement-board">
        <div className="achievement-board-header">
          <div>
            <p className="eyebrow">{selectedDefinition.label}</p>
            <h3>{selectedDefinition.description}</h3>
          </div>
          <strong>{achievementStats[selectedCategory].toLocaleString('fr-FR')}</strong>
        </div>

        <div className="achievement-list">
          {selectedAchievements.map((achievement, index) => {
            const progress = achievementStats[achievement.category]
            const completed = progress >= achievement.target
            const claimed = claimedAchievementSet.has(achievement.id)
            const canClaim = completed && !claimed

            return (
              <motion.article
                className={`achievement-card ${completed ? 'is-complete' : ''} ${
                  claimed ? 'is-claimed' : ''
                }`}
                key={achievement.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.012, 0.24) }}
              >
                <div className="achievement-medal">
                  <span>{achievement.tier}</span>
                </div>

                <div className="achievement-card-main">
                  <div className="achievement-card-title">
                    <div>
                      <h3>{achievement.title}</h3>
                      <p>
                        {Math.min(progress, achievement.target).toLocaleString('fr-FR')} /{' '}
                        {achievement.target.toLocaleString('fr-FR')}
                      </p>
                    </div>
                    <span>{completed ? (claimed ? 'Réclamé' : 'Terminé') : 'En cours'}</span>
                  </div>
                  <ProgressBar
                    value={Math.min(progress, achievement.target)}
                    max={achievement.target}
                    label={`Progression ${achievement.title}`}
                  />
                  <strong className="achievement-reward">{getRewardLabel(achievement.reward, villageLevel)}</strong>
                </div>

                <motion.button
                  className="secondary-button achievement-claim-button"
                  type="button"
                  onClick={() => claimAchievement(achievement.id)}
                  disabled={!canClaim}
                  whileHover={canClaim ? { scale: 1.04 } : undefined}
                  whileTap={canClaim ? { scale: 0.96 } : undefined}
                >
                  <GameIcon variant={claimed ? 'trophy' : 'chest'} size="sm" />
                  {claimed ? 'OK' : 'Réclamer'}
                </motion.button>
              </motion.article>
            )
          })}
        </div>
      </div>
    </GameCard>
  )
}
