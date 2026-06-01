import { motion } from 'framer-motion'
import {
  PRESTIGE_MIN_VILLAGE_LEVEL,
  getNextPrestigePointVillage,
  getPrestigeBuildingCostMultiplier,
  getPrestigeCoinMultiplier,
  getPrestigeEventRewardMultiplier,
  getPrestigePointsForVillage,
  getPrestigeSpinRegenInterval,
  getPrestigeTalentCost,
  getPrestigeTreeRewardMultiplier,
  prestigeMajorMilestones,
  prestigeTalentDefinitions,
} from '../lib/prestige'
import { SPIN_REGEN_INTERVAL_MS } from '../lib/gameLogic'
import { getRewardLabel } from '../lib/rewards'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import SectionTitle from './ui/SectionTitle'

function formatPercent(value: number): string {
  return `${Math.round(value * 100)}%`
}

export default function Prestige() {
  const villageLevel = useGameStore((state) => state.villageLevel)
  const prestige = useGameStore((state) => state.prestige)
  const performPrestige = useGameStore((state) => state.performPrestige)
  const buyPrestigeTalent = useGameStore((state) => state.buyPrestigeTalent)
  const claimPrestigeMajorMilestone = useGameStore((state) => state.claimPrestigeMajorMilestone)
  const availablePoints = getPrestigePointsForVillage(villageLevel)
  const nextPointVillage = getNextPrestigePointVillage(villageLevel)
  const canPrestige = availablePoints > 0
  const coinBonus = getPrestigeCoinMultiplier(prestige) - 1
  const buildingDiscount = 1 - getPrestigeBuildingCostMultiplier(prestige)
  const regenReduction = 1 - getPrestigeSpinRegenInterval(prestige, SPIN_REGEN_INTERVAL_MS) / SPIN_REGEN_INTERVAL_MS
  const eventBonus = getPrestigeEventRewardMultiplier(prestige) - 1
  const treeBonus = getPrestigeTreeRewardMultiplier(prestige) - 1
  const progressStart = PRESTIGE_MIN_VILLAGE_LEVEL
  const progressEnd = Math.max(progressStart + 1, nextPointVillage)
  const progressValue = Math.max(0, villageLevel - progressStart)
  const progressMax = Math.max(1, progressEnd - progressStart)

  return (
    <GameCard className="prestige-panel game-card-treasure">
      <SectionTitle
        eyebrow={`Prestige ${prestige.level} · ${prestige.points} point${prestige.points > 1 ? 's' : ''}`}
        title="Prestige royal"
        icon={<GameIcon variant="prestige" size="md" />}
        aside={
          <motion.button
            className="secondary-button prestige-reset-button"
            type="button"
            onClick={performPrestige}
            disabled={!canPrestige}
            whileHover={canPrestige ? { scale: 1.03, y: -2 } : undefined}
            whileTap={canPrestige ? { scale: 0.96 } : undefined}
          >
            <GameIcon variant="spark" size="sm" />
            {canPrestige ? `Prestige +${availablePoints}` : `Village ${PRESTIGE_MIN_VILLAGE_LEVEL}`}
          </motion.button>
        }
      />

      <div className="prestige-layout">
        <section className="prestige-core">
          <div className="prestige-emblem" aria-hidden="true">
            <span className="prestige-ring prestige-ring-one" />
            <span className="prestige-ring prestige-ring-two" />
            <GameIcon variant="prestige" size="xl" />
          </div>

          <div className="prestige-copy">
            <p className="eyebrow">Cycle permanent</p>
            <h3>
              Convertis ton village en points de prestige, puis repars au village 1 avec des bonus permanents.
            </h3>
            <p>
              Les cartes, coffres, potions, succès, arbre royal, roue et talents sont conservés. Les pièces,
              boucliers, bâtiments et boss du village sont réinitialisés.
            </p>
          </div>

          <div className="prestige-progress">
            <div>
              <span>Prochain gain de point</span>
              <strong>
                {canPrestige
                  ? `${availablePoints} point${availablePoints > 1 ? 's' : ''} disponibles`
                  : `Débloqué au village ${PRESTIGE_MIN_VILLAGE_LEVEL}`}
              </strong>
            </div>
            <ProgressBar value={progressValue} max={progressMax} label="Progression prestige" />
            <small>Prochain palier de rendement : village {nextPointVillage}</small>
          </div>
        </section>

        <section className="prestige-stats">
          <article>
            <span>Pièces</span>
            <strong>+{formatPercent(coinBonus)}</strong>
          </article>
          <article>
            <span>Construction</span>
            <strong>-{formatPercent(buildingDiscount)}</strong>
          </article>
          <article>
            <span>Régénération</span>
            <strong>-{formatPercent(regenReduction)}</strong>
          </article>
          <article>
            <span>Évènements</span>
            <strong>+{formatPercent(eventBonus)}</strong>
          </article>
          <article>
            <span>Arbre</span>
            <strong>+{formatPercent(treeBonus)}</strong>
          </article>
          <article>
            <span>Meilleur village</span>
            <strong>{prestige.highestVillageLevel}</strong>
          </article>
        </section>
      </div>

      <section className="prestige-milestone-track">
        <div className="quest-section-heading">
          <strong>Paliers majeurs</strong>
          <span>Récompenses gratuites aux grands niveaux de prestige</span>
        </div>
        <div className="prestige-milestone-grid">
          {prestigeMajorMilestones.map((milestone) => {
            const claimed = prestige.claimedMajorMilestones.includes(milestone.level)
            const ready = prestige.level >= milestone.level && !claimed

            return (
              <motion.article
                className={`prestige-milestone ${ready ? 'can-claim' : ''} ${claimed ? 'is-claimed' : ''}`}
                key={milestone.level}
                whileHover={{ y: -3 }}
              >
                <div className="prestige-milestone-level">Niv. {milestone.level}</div>
                <h3>{milestone.title}</h3>
                <p>{milestone.description}</p>
                <strong>{getRewardLabel(milestone.reward, villageLevel)}</strong>
                <motion.button
                  className="secondary-button prestige-talent-button"
                  type="button"
                  onClick={() => claimPrestigeMajorMilestone(milestone.level)}
                  disabled={!ready}
                  whileHover={ready ? { scale: 1.03 } : undefined}
                  whileTap={ready ? { scale: 0.96 } : undefined}
                >
                  {claimed ? 'Réclamé' : ready ? 'Réclamer' : 'Verrouillé'}
                </motion.button>
              </motion.article>
            )
          })}
        </div>
      </section>

      <div className="prestige-talent-grid">
        {prestigeTalentDefinitions.map((talent) => {
          const currentLevel = prestige.talents[talent.id]
          const maxed = currentLevel >= talent.maxLevel
          const cost = getPrestigeTalentCost(talent.id, currentLevel)
          const canBuy = !maxed && prestige.points >= cost

          return (
            <motion.article
              className={`prestige-talent ${canBuy ? 'can-buy' : ''} ${maxed ? 'is-maxed' : ''}`}
              key={talent.id}
              whileHover={{ y: -4 }}
            >
              <div className="prestige-talent-top">
                <span className="prestige-talent-icon">{talent.icon}</span>
                <div>
                  <h3>{talent.name}</h3>
                  <p>{talent.description}</p>
                </div>
              </div>

              <ProgressBar value={currentLevel} max={talent.maxLevel} label={`Talent ${talent.name}`} />

              <div className="prestige-talent-bottom">
                <span>
                  Niv. {currentLevel}/{talent.maxLevel} · {talent.effectLabel}
                </span>
                <motion.button
                  className="secondary-button prestige-talent-button"
                  type="button"
                  onClick={() => buyPrestigeTalent(talent.id)}
                  disabled={!canBuy}
                  whileHover={canBuy ? { scale: 1.03 } : undefined}
                  whileTap={canBuy ? { scale: 0.96 } : undefined}
                >
                  {maxed ? 'Max' : `${cost} pt`}
                </motion.button>
              </div>
            </motion.article>
          )
        })}
      </div>
    </GameCard>
  )
}
