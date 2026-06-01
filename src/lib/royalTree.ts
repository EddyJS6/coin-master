import type { GameReward, RoyalTreeState } from '../types'
import { scaleCoinsByVillage } from './economy'

export const ROYAL_TREE_MAX_LEVEL = 200
export const ROYAL_TREE_HARVEST_INTERVAL_MS = 60 * 60 * 1000

const productionAnchors = [
  { level: 1, coinsPerVillageLevel: 800 },
  { level: 25, coinsPerVillageLevel: 8_000 },
  { level: 100, coinsPerVillageLevel: 32_000 },
  { level: 200, coinsPerVillageLevel: 90_000 },
]

export function createInitialRoyalTree(now = Date.now()): RoyalTreeState {
  return {
    level: 1,
    lastClaimAt: now,
  }
}

export function getRoyalTreeStorageHours(level: number): number {
  return 8 + Math.floor(Math.max(1, level) / 25)
}

export function getRoyalTreeProductionBonus(level: number): number {
  return 1 + Math.floor(Math.max(1, level) / 10) * 0.02
}

function interpolateProduction(level: number): number {
  const clampedLevel = Math.max(1, Math.min(ROYAL_TREE_MAX_LEVEL, level))

  for (let index = 1; index < productionAnchors.length; index += 1) {
    const previous = productionAnchors[index - 1]
    const next = productionAnchors[index]

    if (clampedLevel <= next.level) {
      const progress = (clampedLevel - previous.level) / (next.level - previous.level)
      return previous.coinsPerVillageLevel + (next.coinsPerVillageLevel - previous.coinsPerVillageLevel) * progress
    }
  }

  return productionAnchors[productionAnchors.length - 1].coinsPerVillageLevel
}

export function getRoyalTreeHourlyCoinsPerVillage(level: number): number {
  const rawProduction = interpolateProduction(level) * getRoyalTreeProductionBonus(level)
  return Math.max(800, Math.round(rawProduction / 100) * 100)
}

export function getRoyalTreeUpgradeCost(level: number, villageLevel: number): number {
  if (level >= ROYAL_TREE_MAX_LEVEL) {
    return 0
  }

  const rawCost = 25_000 * Math.pow(level, 1.55) * Math.sqrt(Math.max(1, villageLevel))
  return Math.ceil(rawCost / 1_000) * 1_000
}

export function getRoyalTreeStoredHours(tree: RoyalTreeState, now = Date.now(), speedMultiplier = 1): number {
  const interval = ROYAL_TREE_HARVEST_INTERVAL_MS / Math.max(1, speedMultiplier)
  const elapsedHours = Math.floor(Math.max(0, now - tree.lastClaimAt) / interval)
  return Math.min(getRoyalTreeStorageHours(tree.level), elapsedHours)
}

export function getRoyalTreeNextHarvestMs(tree: RoyalTreeState, now = Date.now(), speedMultiplier = 1): number {
  if (getRoyalTreeStoredHours(tree, now, speedMultiplier) > 0) {
    return 0
  }

  return Math.max(0, tree.lastClaimAt + ROYAL_TREE_HARVEST_INTERVAL_MS / Math.max(1, speedMultiplier) - now)
}

export function rollRoyalTreeReward(tree: RoyalTreeState, villageLevel: number, now = Date.now(), speedMultiplier = 1): {
  reward: GameReward
  hours: number
  nextClaimAt: number
} {
  const hours = getRoyalTreeStoredHours(tree, now, speedMultiplier)
  const hourlyCoins = scaleCoinsByVillage(getRoyalTreeHourlyCoinsPerVillage(tree.level), villageLevel)
  const reward: GameReward = {
    coins: hourlyCoins * hours,
    spins: hours * (1 + Math.floor(tree.level / 25)),
  }

  for (let hour = 0; hour < hours; hour += 1) {
    if (Math.random() < Math.min(0.35, 0.04 + tree.level * 0.001)) {
      reward.cards = (reward.cards ?? 0) + 1
    }

    if (Math.random() < Math.min(0.18, 0.01 + tree.level * 0.0007)) {
      reward.randomChests = (reward.randomChests ?? 0) + 1
    }

    if (Math.random() < Math.min(0.12, 0.005 + tree.level * 0.0005)) {
      reward.randomPotions = (reward.randomPotions ?? 0) + 1
    }
  }

  return {
    reward,
    hours,
    nextClaimAt:
      hours >= getRoyalTreeStorageHours(tree.level)
        ? now
        : tree.lastClaimAt + hours * (ROYAL_TREE_HARVEST_INTERVAL_MS / Math.max(1, speedMultiplier)),
  }
}
