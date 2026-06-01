import type { AchievementCategory, AchievementDefinition, AchievementStats, GameReward } from '../types'

export const ACHIEVEMENTS_PER_CATEGORY = 200
const LEGACY_ACHIEVEMENTS_PER_CATEGORY = 50
const BASE_COIN_REWARD = 60
const COIN_REWARD_EXPONENT = 1.45

interface AchievementCategoryDefinition {
  id: AchievementCategory
  label: string
  shortLabel: string
  description: string
  icon: string
  minTarget: number
  maxTarget: number
  finalTarget: number
  coinRewardMultiplier: number
  spinRewardMultiplier: number
}

export const achievementCategories: AchievementCategoryDefinition[] = [
  {
    id: 'spins',
    label: 'Tours lancés',
    shortLabel: 'Tours',
    description: 'Effectuer des tours à la machine.',
    icon: '\u26a1',
    minTarget: 1_000,
    maxTarget: 1_000_000_000,
    finalTarget: 1_000_000_000_000,
    coinRewardMultiplier: 0.8,
    spinRewardMultiplier: 1.15,
  },
  {
    id: 'attacks',
    label: 'Attaques',
    shortLabel: 'Attaques',
    description: 'Déclencher des attaques ou frapper un boss.',
    icon: '\u{1f528}',
    minTarget: 1,
    maxTarget: 1_000_000,
    finalTarget: 1_000_000_000,
    coinRewardMultiplier: 0.95,
    spinRewardMultiplier: 1,
  },
  {
    id: 'raids',
    label: 'Raids',
    shortLabel: 'Raids',
    description: 'Réussir des raids depuis les rouleaux.',
    icon: '\u26cf\ufe0f',
    minTarget: 1,
    maxTarget: 1_000_000,
    finalTarget: 1_000_000_000,
    coinRewardMultiplier: 1,
    spinRewardMultiplier: 1.05,
  },
  {
    id: 'constructions',
    label: 'Constructions',
    shortLabel: 'Constructions',
    description: 'Améliorer les bâtiments des villages.',
    icon: '\u{1f3f0}',
    minTarget: 10,
    maxTarget: 1_000_000,
    finalTarget: 100_000_000,
    coinRewardMultiplier: 0.9,
    spinRewardMultiplier: 1,
  },
  {
    id: 'coins',
    label: 'Pièces gagnées',
    shortLabel: 'Pièces',
    description: 'Cumuler des pièces gagnées par les récompenses.',
    icon: '\u{1fa99}',
    minTarget: 10_000,
    maxTarget: 10_000_000_000,
    finalTarget: 10_000_000_000_000,
    coinRewardMultiplier: 1.1,
    spinRewardMultiplier: 0.9,
  },
  {
    id: 'cards',
    label: 'Cartes collectées',
    shortLabel: 'Cartes',
    description: 'Obtenir des cartes, doublons inclus.',
    icon: '\u{1f3b4}',
    minTarget: 100,
    maxTarget: 1_000_000_000,
    finalTarget: 1_000_000_000_000,
    coinRewardMultiplier: 1,
    spinRewardMultiplier: 1.3,
  },
  {
    id: 'chests',
    label: 'Coffres ouverts',
    shortLabel: 'Coffres',
    description: 'Ouvrir des coffres de collection.',
    icon: '\u{1f381}',
    minTarget: 1,
    maxTarget: 1_000_000,
    finalTarget: 1_000_000_000,
    coinRewardMultiplier: 1.15,
    spinRewardMultiplier: 1.1,
  },
  {
    id: 'potions',
    label: 'Potions utilisées',
    shortLabel: 'Potions',
    description: 'Activer des potions depuis ton inventaire.',
    icon: '\u{1f9ea}',
    minTarget: 1,
    maxTarget: 1_000_000,
    finalTarget: 1_000_000_000,
    coinRewardMultiplier: 1.2,
    spinRewardMultiplier: 1.1,
  },
  {
    id: 'shields',
    label: 'Boucliers gagnés',
    shortLabel: 'Boucliers',
    description: 'Gagner des boucliers depuis les récompenses.',
    icon: '\u{1f6e1}\ufe0f',
    minTarget: 1,
    maxTarget: 1_000_000,
    finalTarget: 1_000_000_000,
    coinRewardMultiplier: 1.05,
    spinRewardMultiplier: 1.05,
  },
  {
    id: 'bombs',
    label: 'Bombes explosées',
    shortLabel: 'Bombes',
    description: 'Déclencher des explosions de bombes sur le village.',
    icon: '\u{1f4a3}',
    minTarget: 1,
    maxTarget: 1_000_000,
    finalTarget: 1_000_000_000,
    coinRewardMultiplier: 1.15,
    spinRewardMultiplier: 1,
  },
  {
    id: 'treeHarvests',
    label: 'Récoltes de l arbre',
    shortLabel: 'Arbre',
    description: 'Récolter les récompenses de l arbre royal.',
    icon: '\u{1f333}',
    minTarget: 1,
    maxTarget: 1_000_000,
    finalTarget: 1_000_000_000,
    coinRewardMultiplier: 1,
    spinRewardMultiplier: 1.2,
  },
]

export function createInitialAchievementStats(): AchievementStats {
  return {
    spins: 0,
    attacks: 0,
    raids: 0,
    constructions: 0,
    coins: 0,
    cards: 0,
    chests: 0,
    potions: 0,
    shields: 0,
    bombs: 0,
    treeHarvests: 0,
  }
}

export function addAchievementProgress(
  stats: AchievementStats,
  progress: Partial<AchievementStats>,
): AchievementStats {
  return {
    spins: stats.spins + Math.max(0, progress.spins ?? 0),
    attacks: stats.attacks + Math.max(0, progress.attacks ?? 0),
    raids: stats.raids + Math.max(0, progress.raids ?? 0),
    constructions: stats.constructions + Math.max(0, progress.constructions ?? 0),
    coins: stats.coins + Math.max(0, progress.coins ?? 0),
    cards: stats.cards + Math.max(0, progress.cards ?? 0),
    chests: (stats.chests ?? 0) + Math.max(0, progress.chests ?? 0),
    potions: (stats.potions ?? 0) + Math.max(0, progress.potions ?? 0),
    shields: (stats.shields ?? 0) + Math.max(0, progress.shields ?? 0),
    bombs: (stats.bombs ?? 0) + Math.max(0, progress.bombs ?? 0),
    treeHarvests: (stats.treeHarvests ?? 0) + Math.max(0, progress.treeHarvests ?? 0),
  }
}

export function getAchievementCategory(category: AchievementCategory): AchievementCategoryDefinition {
  return achievementCategories.find((item) => item.id === category) ?? achievementCategories[0]
}

function roundCoinReward(value: number): number {
  const step = value < 100 ? 10 : value < 1_000 ? 50 : value < 10_000 ? 250 : 1_000

  return Math.max(step, Math.round(value / step) * step)
}

function roundAchievementTarget(value: number): number {
  if (value < 100) {
    return Math.max(1, Math.round(value))
  }

  const magnitude = 10 ** Math.max(0, Math.floor(Math.log10(value)) - 2)

  return Math.round(value / magnitude) * magnitude
}

function createExponentialThresholds(
  minTarget: number,
  maxTarget: number,
  count: number,
  includeMinTarget: boolean,
): number[] {
  const thresholds: number[] = []
  const ratio = maxTarget / minTarget

  for (let index = 0; index < count; index += 1) {
    if (index === 0 && includeMinTarget) {
      thresholds.push(minTarget)
      continue
    }

    if (index === count - 1) {
      thresholds.push(maxTarget)
      continue
    }

    const progress = index / (count - 1)
    const rawValue = minTarget * Math.pow(ratio, progress)
    const previous = thresholds[index - 1] ?? 0
    const threshold = Math.min(maxTarget, roundAchievementTarget(rawValue))

    thresholds.push(Math.max(previous + 1, threshold))
  }

  return thresholds
}

function createThresholds(minTarget: number, maxTarget: number, finalTarget: number): number[] {
  const legacyThresholds = createExponentialThresholds(
    minTarget,
    maxTarget,
    LEGACY_ACHIEVEMENTS_PER_CATEGORY,
    true,
  )
  const futureThresholds = createExponentialThresholds(
    maxTarget,
    finalTarget,
    ACHIEVEMENTS_PER_CATEGORY - LEGACY_ACHIEVEMENTS_PER_CATEGORY + 1,
    true,
  ).slice(1)

  return [...legacyThresholds, ...futureThresholds]
}

function getAchievementReward(
  categoryDefinition: AchievementCategoryDefinition,
  tier: number,
): GameReward {
  const level = tier + 1
  const progress = level / ACHIEVEMENTS_PER_CATEGORY
  const coinReward = roundCoinReward(
    BASE_COIN_REWARD * Math.pow(level, COIN_REWARD_EXPONENT) * categoryDefinition.coinRewardMultiplier,
  )
  const spinReward = Math.round(8 * Math.pow(level, 1.55) * categoryDefinition.spinRewardMultiplier)

  return {
    coinsPerVillageLevel: Math.floor(coinReward / 2),
    spins: Math.floor(spinReward / 2),
    cards: tier >= 8 ? Math.floor(Math.max(1, Math.floor(progress * 18)) / 2) : 0,
    randomChests: tier >= 10 ? Math.floor(Math.max(1, Math.floor(progress * 10)) / 2) : 0,
    randomPotions: tier >= 15 ? Math.floor(Math.max(1, Math.floor(progress * 12)) / 2) : 0,
  }
}

let achievementsCache: AchievementDefinition[] | null = null
let achievementsByIdCache: Map<string, AchievementDefinition> | null = null
let achievementsByCategoryCache: Map<AchievementCategory, AchievementDefinition[]> | null = null

export function getAchievements(): AchievementDefinition[] {
  if (!achievementsCache) {
    achievementsCache = achievementCategories.flatMap((categoryDefinition) =>
      createThresholds(categoryDefinition.minTarget, categoryDefinition.maxTarget, categoryDefinition.finalTarget).map((target, tier) => ({
        id: `${categoryDefinition.id}-${tier + 1}`,
        category: categoryDefinition.id,
        tier: tier + 1,
        title: `${categoryDefinition.shortLabel} ${tier + 1}`,
        description: `${categoryDefinition.description} Objectif : ${target.toLocaleString('fr-FR')}.`,
        target,
        reward: getAchievementReward(categoryDefinition, tier),
      })),
    )
  }

  return achievementsCache
}

export function getAchievementsByCategory(category: AchievementCategory): AchievementDefinition[] {
  if (!achievementsByCategoryCache) {
    achievementsByCategoryCache = new Map(
      achievementCategories.map((categoryDefinition) => [
        categoryDefinition.id,
        getAchievements().filter((achievement) => achievement.category === categoryDefinition.id),
      ]),
    )
  }

  return achievementsByCategoryCache.get(category) ?? []
}

export function getAchievementById(achievementId: string): AchievementDefinition | undefined {
  if (!achievementsByIdCache) {
    achievementsByIdCache = new Map(getAchievements().map((achievement) => [achievement.id, achievement]))
  }

  return achievementsByIdCache.get(achievementId)
}
