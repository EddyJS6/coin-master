import { motion } from 'framer-motion'
import {
  ROYAL_TREE_HARVEST_INTERVAL_MS,
  ROYAL_TREE_MAX_LEVEL,
  getRoyalTreeHourlyCoinsPerVillage,
  getRoyalTreeNextHarvestMs,
  getRoyalTreeStorageHours,
  getRoyalTreeStoredHours,
  getRoyalTreeUpgradeCost,
} from '../lib/royalTree'
import { getFlashRoyalTreeSpeedMultiplier, isFlashEventActive } from '../lib/flashEvents'
import { scaleCoinsByVillage } from '../lib/economy'
import { getPrestigeTreeRewardMultiplier, scaleReward } from '../lib/prestige'
import { getArtifactTreeRewardMultiplier } from '../lib/artifacts'
import { getRewardLabel } from '../lib/rewards'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import SectionTitle from './ui/SectionTitle'

interface RoyalTreeProps {
  now: number
}

function formatTreeTime(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

function getTreeStage(level: number): string {
  if (level >= 150) {
    return 'Ancien mythique'
  }

  if (level >= 100) {
    return 'Canopée royale'
  }

  if (level >= 50) {
    return 'Grand arbre'
  }

  if (level >= 25) {
    return 'Jeune arbre'
  }

  return 'Pousse royale'
}

export default function RoyalTree({ now }: RoyalTreeProps) {
  const coins = useGameStore((state) => state.coins)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const royalTree = useGameStore((state) => state.royalTree)
  const prestige = useGameStore((state) => state.prestige)
  const artifacts = useGameStore((state) => state.artifacts)
  const activeFlashEvent = useGameStore((state) => state.activeFlashEvent)
  const claimRoyalTreeReward = useGameStore((state) => state.claimRoyalTreeReward)
  const upgradeRoyalTree = useGameStore((state) => state.upgradeRoyalTree)
  const treeSpeedMultiplier = getFlashRoyalTreeSpeedMultiplier(activeFlashEvent)
  const storedHours = getRoyalTreeStoredHours(royalTree, now, treeSpeedMultiplier)
  const storageHours = getRoyalTreeStorageHours(royalTree.level)
  const nextHarvestMs = getRoyalTreeNextHarvestMs(royalTree, now, treeSpeedMultiplier)
  const treeRewardMultiplier = getPrestigeTreeRewardMultiplier(prestige) * getArtifactTreeRewardMultiplier(artifacts)
  const baseHourlyCoins = scaleCoinsByVillage(getRoyalTreeHourlyCoinsPerVillage(royalTree.level), villageLevel)
  const hourlyCoins = Math.floor(baseHourlyCoins * treeRewardMultiplier)
  const upgradeCost = getRoyalTreeUpgradeCost(royalTree.level, villageLevel)
  const canUpgrade = royalTree.level < ROYAL_TREE_MAX_LEVEL && coins >= upgradeCost
  const canClaim = storedHours > 0
  const progressToNextHour =
    storedHours > 0
      ? 1
      : 1 - Math.min(1, nextHarvestMs / (ROYAL_TREE_HARVEST_INTERVAL_MS / treeSpeedMultiplier))
  const previewReward = scaleReward({
    coins: baseHourlyCoins * storedHours,
    spins: storedHours * (1 + Math.floor(royalTree.level / 25)),
  }, treeRewardMultiplier)
  const milestoneLevels = [10, 25, 50, 75, 100, 125, 150, 175, 200]

  return (
    <GameCard className="royal-tree-panel" variant="event">
      <SectionTitle
        eyebrow={getTreeStage(royalTree.level)}
        title="Arbre royal"
        icon={<GameIcon variant="tree" size="md" />}
      />

      <div className="royal-tree-layout">
        <div className="royal-tree-art" aria-hidden="true">
          <span className="royal-tree-glow" />
          <motion.span
            className="royal-tree-trunk"
            animate={{ scaleY: [1, 1.025, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            className="royal-tree-crown royal-tree-crown-main"
            animate={{ y: [0, -5, 0], rotate: [0, 1.5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <span className="royal-tree-crown royal-tree-crown-left" />
          <span className="royal-tree-crown royal-tree-crown-right" />
          <span className="royal-tree-fruit royal-tree-fruit-one" />
          <span className="royal-tree-fruit royal-tree-fruit-two" />
          <span className="royal-tree-fruit royal-tree-fruit-three" />
          <strong>Niv. {royalTree.level}</strong>
        </div>

        <div className="royal-tree-controls">
          <div className="royal-tree-stats">
            <article>
              <span>Production</span>
              <strong>{hourlyCoins.toLocaleString('fr-FR')}</strong>
              <em>pièces / heure</em>
            </article>
            <article>
              <span>Stockage</span>
              <strong>
                {storedHours}/{storageHours}h
              </strong>
              <em>{canClaim ? 'récolte prête' : `${formatTreeTime(nextHarvestMs)} restant`}</em>
            </article>
            <article>
              <span>Bonus</span>
              <strong>{isFlashEventActive(activeFlashEvent, 'growth') ? 'x4' : `+${Math.floor(royalTree.level / 10) * 2}%`}</strong>
              <em>{isFlashEventActive(activeFlashEvent, 'growth') ? 'évènement éclair' : 'production arbre'}</em>
            </article>
          </div>

          <div className="royal-tree-progress">
            <div>
              <span>Prochaine récolte</span>
              <strong>{canClaim ? getRewardLabel(previewReward) : 'En pousse'}</strong>
            </div>
            <ProgressBar value={canClaim ? storedHours : progressToNextHour} max={canClaim ? storageHours : 1} label="Récolte arbre royal" />
          </div>

          <div className="royal-tree-actions">
            <motion.button
              className="secondary-button treasure-button"
              type="button"
              onClick={claimRoyalTreeReward}
              disabled={!canClaim}
              whileHover={canClaim ? { scale: 1.03, y: -2 } : undefined}
              whileTap={canClaim ? { scale: 0.96 } : undefined}
            >
              <GameIcon variant="spark" size="sm" />
              Récolter
            </motion.button>
            <motion.button
              className="secondary-button royal-tree-upgrade-button"
              type="button"
              onClick={upgradeRoyalTree}
              disabled={!canUpgrade}
              whileHover={canUpgrade ? { scale: 1.03, y: -2 } : undefined}
              whileTap={canUpgrade ? { scale: 0.96 } : undefined}
            >
              <GameIcon variant="coin" size="sm" />
              {royalTree.level >= ROYAL_TREE_MAX_LEVEL ? 'Maximum' : upgradeCost.toLocaleString('fr-FR')}
            </motion.button>
          </div>
        </div>
      </div>

      <div className="royal-tree-milestones" aria-label="Paliers de l'arbre royal">
        {milestoneLevels.map((level) => {
          const reached = royalTree.level >= level

          return (
            <span className={reached ? 'is-reached' : ''} key={level}>
              {level}
            </span>
          )
        })}
      </div>
    </GameCard>
  )
}
