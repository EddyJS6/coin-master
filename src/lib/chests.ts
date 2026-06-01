import type { ChestInventory, ChestRarity, GameReward } from '../types'
import { scaleCoinsByVillage } from './economy'
import { getRandomInt } from './rewards'

export const CHEST_RARITIES: ChestRarity[] = ['common', 'rare', 'epic', 'legendary', 'mythic']

export const chestRarityLabels: Record<ChestRarity, string> = {
  common: 'Commune',
  rare: 'Rare',
  epic: 'Epique',
  legendary: 'Legendaire',
  mythic: 'Mythique',
}

export const chestDefinitions: Record<
  ChestRarity,
  { name: string; icon: string; tone: string; baseCost: number; content: string }
> = {
  common: {
    name: 'Coffre commun',
    icon: '\u{1f4e6}',
    tone: 'chest-common',
    baseCost: 4_000,
    content: '1 carte, 1 fragment, 700-2 000 pieces x village, 10% de chance de +3 tours',
  },
  rare: {
    name: 'Coffre rare',
    icon: '\u{1f499}',
    tone: 'chest-rare',
    baseCost: 12_000,
    content: '2 cartes, 2 fragments, 2 500-6 500 pieces x village, 25% de chance de +10 tours, 20% de chance de potion',
  },
  epic: {
    name: 'Coffre epique',
    icon: '\u{1f49c}',
    tone: 'chest-epic',
    baseCost: 36_000,
    content: '4 cartes, 4 fragments, 8 000-22 000 pieces x village, +25 tours, 1 potion, 25% de chance de bouclier',
  },
  legendary: {
    name: 'Coffre legendaire',
    icon: '\u{1f3c6}',
    tone: 'chest-legendary',
    baseCost: 120_000,
    content: '8 cartes, 8 fragments, 25 000-70 000 pieces x village, +100 tours, 2 potions, 1 bouclier',
  },
  mythic: {
    name: 'Coffre mythique',
    icon: '\u{1f4ab}',
    tone: 'chest-mythic',
    baseCost: 2_500_000,
    content: '18 cartes, 3 legendaires garanties, 20 fragments, 300 000-900 000 pieces x village, +500 tours, 5 potions, 3 boucliers',
  },
}

export function createInitialChestInventory(): ChestInventory {
  return CHEST_RARITIES.reduce<ChestInventory>((inventory, rarity) => {
    inventory[rarity] = 0
    return inventory
  }, {} as ChestInventory)
}

export function getChestCost(rarity: ChestRarity, villageLevel: number): number {
  return chestDefinitions[rarity].baseCost * villageLevel
}

export function getRandomChestRarity(): ChestRarity {
  const roll = Math.random()

  if (roll < 0.55) {
    return 'common'
  }

  if (roll < 0.85) {
    return 'rare'
  }

  if (roll < 0.965) {
    return 'epic'
  }

  if (roll < 0.995) {
    return 'legendary'
  }

  return 'mythic'
}

export function rollChestReward(rarity: ChestRarity, villageLevel = 1): GameReward & { potions?: number } {
  const level = Math.max(1, villageLevel)

  if (rarity === 'common') {
    return {
      coins: scaleCoinsByVillage(getRandomInt(700, 2_000), level),
      cards: 1,
      spins: Math.random() < 0.1 ? 3 : 0,
      artifactFragments: 1,
    }
  }

  if (rarity === 'rare') {
    return {
      coins: scaleCoinsByVillage(getRandomInt(2_500, 6_500), level),
      cards: 2,
      spins: Math.random() < 0.25 ? 10 : 0,
      potions: Math.random() < 0.2 ? 1 : 0,
      artifactFragments: 2,
    }
  }

  if (rarity === 'epic') {
    return {
      coins: scaleCoinsByVillage(getRandomInt(8_000, 22_000), level),
      cards: 4,
      spins: 25,
      shields: Math.random() < 0.25 ? 1 : 0,
      potions: 1,
      artifactFragments: 4,
    }
  }

  if (rarity === 'legendary') {
    return {
      coins: scaleCoinsByVillage(getRandomInt(25_000, 70_000), level),
      cards: 8,
      spins: 100,
      shields: 1,
      potions: 2,
      artifactFragments: 8,
    }
  }

  return {
    coins: scaleCoinsByVillage(getRandomInt(300_000, 900_000), level),
    cards: 18,
    guaranteedCards: { legendary: 3 },
    spins: 500,
    shields: 3,
    potions: 5,
    kingTokens: 1,
    artifactFragments: 20,
  }
}
