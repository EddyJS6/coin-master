import { motion } from 'framer-motion'
import {
  BUILDING_MAX_LEVEL,
  buildings,
  canAdvanceVillage,
  getBuildingCost,
} from '../lib/gameLogic'
import { getFlashBuildingCostMultiplier, isFlashEventActive } from '../lib/flashEvents'
import { getPrestigeBuildingCostMultiplier } from '../lib/prestige'
import { getActivePotionEffects, getDiscountedBuildingCost } from '../lib/potions'
import { buildingTone } from '../lib/uiTheme'
import { getNextVillageTheme, getVillageTheme, villageThemes } from '../lib/villages'
import { useGameStore } from '../store/gameStore'
import BossPanel from './BossPanel'
import ChapterQuestPanel from './ChapterQuestPanel'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import SectionTitle from './ui/SectionTitle'

export default function Village() {
  const coins = useGameStore((state) => state.coins)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const buildingLevels = useGameStore((state) => state.buildingLevels)
  const activePotions = useGameStore((state) => state.activePotions)
  const activeFlashEvent = useGameStore((state) => state.activeFlashEvent)
  const prestige = useGameStore((state) => state.prestige)
  const upgradeBuilding = useGameStore((state) => state.upgradeBuilding)
  const advanceVillage = useGameStore((state) => state.advanceVillage)
  const villageComplete = canAdvanceVillage(buildingLevels)
  const villageTheme = getVillageTheme(villageLevel)
  const nextVillageTheme = getNextVillageTheme(villageLevel)
  const architectDiscount = getActivePotionEffects(activePotions).buildingCostDiscount
  const hasLowCostEvent = isFlashEventActive(activeFlashEvent, 'village-low-cost')

  return (
    <GameCard className={`village-panel village-world village-theme-${villageTheme.id}`}>
      <SectionTitle
        eyebrow={`Monde ${villageTheme.level}/${villageThemes.length}`}
        title={villageTheme.name}
        icon={<GameIcon variant="castle" size="md" />}
        aside={
          <motion.button
            className="secondary-button treasure-button"
            type="button"
            onClick={advanceVillage}
            disabled={!villageComplete}
            whileHover={villageComplete ? { scale: 1.04 } : undefined}
            whileTap={villageComplete ? { scale: 0.96 } : undefined}
          >
            <GameIcon variant="spark" size="sm" />
            Village suivant
          </motion.button>
        }
      />

      <div className="village-hero">
        <div className="village-scene" aria-hidden="true">
          <span className="village-sun" />
          <span className="village-cloud village-cloud-one" />
          <span className="village-cloud village-cloud-two" />
          <span className="village-hill village-hill-back" />
          <span className="village-hill village-hill-front" />
          <span className="village-path" />
          <span className="village-landmark">{villageTheme.icon}</span>
        </div>
        <div className="village-copy">
          <p>{villageTheme.subtitle}</p>
          <span>
            {nextVillageTheme ? `Prochain monde : ${nextVillageTheme.name}` : 'Dernier monde thématique atteint'}
          </span>
        </div>
      </div>

      <ChapterQuestPanel />

      <BossPanel />

      <div className="building-grid">
        {buildings.map((building, index) => {
          const level = buildingLevels[building.id]
          const isMaxed = level >= BUILDING_MAX_LEVEL
          const baseCost = getBuildingCost(level, villageLevel)
          const cost = Math.ceil(
            getDiscountedBuildingCost(baseCost, activePotions) *
              getPrestigeBuildingCostMultiplier(prestige) *
              getFlashBuildingCostMultiplier(activeFlashEvent) /
              100,
          ) * 100
          const canUpgrade = !isMaxed && coins >= cost

          return (
            <motion.article
              className={`building-card ${buildingTone[building.id]} building-${building.id} ${
                isMaxed ? 'is-maxed' : ''
              }`}
              key={building.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <div className="building-visual" aria-hidden="true">
                <span className="building-ground" />
                <span className="building-body" />
                <span className="building-roof" />
                <span className="building-door" />
                <GameIcon variant={building.id} size="md" className="building-badge" />
              </div>

              <div className="building-top">
                <div>
                  <h3>{building.name}</h3>
                  <p>{isMaxed ? 'Niveau maximum' : `Niveau ${level}/5`}</p>
                  {!isMaxed && architectDiscount > 0 ? (
                    <span className="building-discount">-15% architecte</span>
                  ) : null}
                  {!isMaxed && hasLowCostEvent ? (
                    <span className="building-discount">-30% éclair</span>
                  ) : null}
                </div>
              </div>

              <ProgressBar value={level} max={BUILDING_MAX_LEVEL} label={`Progression ${building.name}`} />

              <div className="level-stars" aria-label={`Niveau ${level} sur 5`}>
                {Array.from({ length: BUILDING_MAX_LEVEL }, (_, starIndex) => (
                  <span className={starIndex < level ? 'filled' : ''} key={starIndex}>
                    ★
                  </span>
                ))}
              </div>

              <motion.button
                className="upgrade-button"
                type="button"
                onClick={() => upgradeBuilding(building.id)}
                disabled={!canUpgrade}
                whileHover={canUpgrade ? { scale: 1.03 } : undefined}
                whileTap={canUpgrade ? { scale: 0.96 } : undefined}
              >
                <GameIcon variant="upgrade" size="sm" />
                {isMaxed ? 'Terminé' : `${cost.toLocaleString('fr-FR')} pièces`}
              </motion.button>
            </motion.article>
          )
        })}
      </div>
    </GameCard>
  )
}
