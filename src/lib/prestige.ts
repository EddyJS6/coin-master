import type { ChestRarity, GameReward, PrestigeState, PrestigeTalentId, PrestigeTalents } from '../types'

export const PRESTIGE_MIN_VILLAGE_LEVEL = 20

export interface PrestigeTalentDefinition {
  id: PrestigeTalentId
  name: string
  description: string
  icon: string
  maxLevel: number
  baseCost: number
  costGrowth: number
  effectPerLevel: number
  effectLabel: string
}

export interface PrestigeMajorMilestone {
  level: number
  title: string
  description: string
  reward: GameReward
}

export const prestigeMajorMilestones: PrestigeMajorMilestone[] = [
  {
    level: 5,
    title: 'Couronne naissante',
    description: 'Le royaume conserve mieux son elan entre deux prestiges.',
    reward: { spins: 5_000, randomChests: 8, artifactFragments: 25 },
  },
  {
    level: 10,
    title: 'Salle du trone',
    description: 'Les coffres royaux commencent a livrer des ressources de long terme.',
    reward: { kingTokens: 2, chests: { legendary: 2 }, artifactFragments: 45 },
  },
  {
    level: 15,
    title: 'Archiviste royal',
    description: 'Un gros coup de pouce pour combler les albums difficiles.',
    reward: { cardExchangeTokens: 2, guaranteedCards: { legendary: 2 }, artifactFragments: 70 },
  },
  {
    level: 20,
    title: 'Premier mythe',
    description: 'Debloque une vraie recompense premium permanente.',
    reward: { spins: 15_000, chests: { mythic: 1 }, artifactFragments: 100 },
  },
  {
    level: 30,
    title: 'Dynastie installee',
    description: 'Le prestige devient une source majeure de coffres et de forge.',
    reward: { kingTokens: 4, chests: { mythic: 2 }, artifactFragments: 150 },
  },
  {
    level: 40,
    title: 'Empire durable',
    description: 'Les cartes legendaires deviennent plus accessibles.',
    reward: { guaranteedCards: { legendary: 5 }, randomChests: 30, artifactFragments: 210 },
  },
  {
    level: 50,
    title: 'Age royal',
    description: 'Une etape majeure pour accelerer les fins de collection.',
    reward: { kingTokens: 8, chests: { mythic: 3 }, artifactFragments: 300 },
  },
  {
    level: 75,
    title: 'Regne immortel',
    description: 'Le compte entre dans une economie de prestige avancee.',
    reward: { spins: 60_000, kingTokens: 12, chests: { mythic: 5 }, artifactFragments: 520 },
  },
  {
    level: 100,
    title: 'Legende fondatrice',
    description: 'Un palier de prestige fait pour les longues parties.',
    reward: { spins: 120_000, kingTokens: 20, chests: { mythic: 8 }, artifactFragments: 900 },
  },
]

export const prestigeTalentDefinitions: PrestigeTalentDefinition[] = [
  {
    id: 'royalTreasury',
    name: 'Tresor royal',
    description: 'Augmente tous les gains de pieces.',
    icon: '\u{1fa99}',
    maxLevel: 50,
    baseCost: 1,
    costGrowth: 1.18,
    effectPerLevel: 0.01,
    effectLabel: '+1% pieces',
  },
  {
    id: 'masterBuilder',
    name: 'Maitre batisseur',
    description: 'Reduit le cout des constructions de village.',
    icon: '\u{1f3f0}',
    maxLevel: 40,
    baseCost: 1,
    costGrowth: 1.2,
    effectPerLevel: 0.01,
    effectLabel: '-1% couts',
  },
  {
    id: 'starEngine',
    name: 'Moteur stellaire',
    description: 'Accelere la regeneration naturelle des tours.',
    icon: '\u26a1',
    maxLevel: 30,
    baseCost: 2,
    costGrowth: 1.24,
    effectPerLevel: 0.015,
    effectLabel: '-1,5% attente',
  },
  {
    id: 'luckyVaults',
    name: 'Coffres chanceux',
    description: 'Ameliore la rarete des coffres aleatoires.',
    icon: '\u{1f381}',
    maxLevel: 25,
    baseCost: 2,
    costGrowth: 1.28,
    effectPerLevel: 0.01,
    effectLabel: '+1% amelioration',
  },
  {
    id: 'eventAura',
    name: 'Aura festive',
    description: 'Augmente les recompenses reclamees dans les evenements.',
    icon: '\u{1f525}',
    maxLevel: 30,
    baseCost: 2,
    costGrowth: 1.26,
    effectPerLevel: 0.01,
    effectLabel: '+1% evenements',
  },
  {
    id: 'ancientRoots',
    name: 'Racines anciennes',
    description: 'Renforce les recompenses de l arbre royal.',
    icon: '\u{1f333}',
    maxLevel: 30,
    baseCost: 2,
    costGrowth: 1.25,
    effectPerLevel: 0.0125,
    effectLabel: '+1,25% arbre',
  },
]

const initialTalents: PrestigeTalents = {
  royalTreasury: 0,
  masterBuilder: 0,
  starEngine: 0,
  luckyVaults: 0,
  eventAura: 0,
  ancientRoots: 0,
}

export function createInitialPrestigeState(): PrestigeState {
  return {
    level: 0,
    points: 0,
    totalPoints: 0,
    highestVillageLevel: 1,
    talents: { ...initialTalents },
    claimedMajorMilestones: [],
  }
}

export function normalizePrestigeState(prestige: PrestigeState | undefined, villageLevel = 1): PrestigeState {
  const initialPrestige = createInitialPrestigeState()

  return {
    ...initialPrestige,
    ...prestige,
    highestVillageLevel: Math.max(villageLevel, prestige?.highestVillageLevel ?? 1),
    claimedMajorMilestones: [...new Set(prestige?.claimedMajorMilestones ?? [])].filter((level) => level > 0),
    talents: {
      ...initialPrestige.talents,
      ...prestige?.talents,
    },
  }
}

export function getPrestigePointsForVillage(villageLevel: number): number {
  if (villageLevel < PRESTIGE_MIN_VILLAGE_LEVEL) {
    return 0
  }

  const progress = villageLevel - PRESTIGE_MIN_VILLAGE_LEVEL + 1
  return Math.max(1, Math.floor(Math.pow(progress, 1.42) + villageLevel / 8))
}

export function getNextPrestigePointVillage(currentVillageLevel: number): number {
  const currentPoints = getPrestigePointsForVillage(currentVillageLevel)
  let villageLevel = Math.max(PRESTIGE_MIN_VILLAGE_LEVEL, currentVillageLevel + 1)

  while (getPrestigePointsForVillage(villageLevel) <= currentPoints) {
    villageLevel += 1
  }

  return villageLevel
}

export function getPrestigeTalentDefinition(talentId: PrestigeTalentId): PrestigeTalentDefinition {
  return prestigeTalentDefinitions.find((talent) => talent.id === talentId) ?? prestigeTalentDefinitions[0]
}

export function getPrestigeTalentCost(talentId: PrestigeTalentId, currentLevel: number): number {
  const talent = getPrestigeTalentDefinition(talentId)

  if (currentLevel >= talent.maxLevel) {
    return 0
  }

  return Math.max(1, Math.ceil(talent.baseCost * Math.pow(currentLevel + 1, talent.costGrowth)))
}

export function getPrestigeCoinMultiplier(prestige: PrestigeState): number {
  return 1 + prestige.level * 0.0125 + prestige.talents.royalTreasury * 0.01
}

export function getPrestigeBuildingCostMultiplier(prestige: PrestigeState): number {
  return Math.max(0.5, 1 - prestige.talents.masterBuilder * 0.01)
}

export function getPrestigeSpinRegenInterval(prestige: PrestigeState, baseIntervalMs: number): number {
  const reduction = Math.min(0.45, prestige.talents.starEngine * 0.015)
  return Math.max(30_000, Math.round(baseIntervalMs * (1 - reduction)))
}

export function getPrestigeEventRewardMultiplier(prestige: PrestigeState): number {
  return 1 + prestige.talents.eventAura * 0.01
}

export function getPrestigeTreeRewardMultiplier(prestige: PrestigeState): number {
  return 1 + prestige.talents.ancientRoots * 0.0125
}

export function scaleReward(reward: GameReward, multiplier: number): GameReward {
  if (multiplier <= 1) {
    return reward
  }

  return {
    ...reward,
    coins: reward.coins ? Math.floor(reward.coins * multiplier) : reward.coins,
    coinsPerVillageLevel: reward.coinsPerVillageLevel
      ? Math.floor(reward.coinsPerVillageLevel * multiplier)
      : reward.coinsPerVillageLevel,
    spins: reward.spins ? Math.floor(reward.spins * multiplier) : reward.spins,
    cards: reward.cards ? Math.floor(reward.cards * multiplier) : reward.cards,
    randomChests: reward.randomChests ? Math.floor(reward.randomChests * multiplier) : reward.randomChests,
    randomPotions: reward.randomPotions ? Math.min(5, Math.floor(reward.randomPotions * multiplier)) : reward.randomPotions,
    artifactFragments: reward.artifactFragments
      ? Math.floor(reward.artifactFragments * multiplier)
      : reward.artifactFragments,
  }
}

export function scaleCoinReward(reward: GameReward, multiplier: number): GameReward {
  if (multiplier <= 1) {
    return reward
  }

  return {
    ...reward,
    coins: reward.coins ? Math.floor(reward.coins * multiplier) : reward.coins,
    coinsPerVillageLevel: reward.coinsPerVillageLevel
      ? Math.floor(reward.coinsPerVillageLevel * multiplier)
      : reward.coinsPerVillageLevel,
  }
}

export function rollPrestigeChestRarity(baseRarity: ChestRarity, prestige: PrestigeState): ChestRarity {
  const upgradeChance = Math.min(0.35, prestige.talents.luckyVaults * 0.01)

  if (Math.random() >= upgradeChance) {
    return baseRarity
  }

  if (baseRarity === 'common') {
    return 'rare'
  }

  if (baseRarity === 'rare') {
    return 'epic'
  }

  if (baseRarity === 'epic') {
    return 'legendary'
  }

  if (baseRarity === 'legendary') {
    return 'mythic'
  }

  return 'mythic'
}
