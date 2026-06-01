import type {
  ActivePotions,
  PotionDefinition,
  PotionEffects,
  PotionId,
  PotionInventory,
  PotionPurchaseCounts,
} from '../types'

export const POTION_DURATION_MS = 10 * 60 * 1000
export const POTION_IDS: PotionId[] = ['greed', 'warrior', 'recharge', 'architect']

export const potionDefinitions: PotionDefinition[] = [
  {
    id: 'greed',
    name: "Potion d'avidité",
    shortName: 'Avidité',
    description: '+35% gros sac par rouleau pendant 10 minutes.',
    icon: '\u{1fa99}',
    tone: 'potion-greed',
    baseCost: 2500,
  },
  {
    id: 'warrior',
    name: 'Potion guerrière',
    shortName: 'Guerrière',
    description: '+35% attaque et pillage par rouleau pendant 10 minutes.',
    icon: '\u2694\ufe0f',
    tone: 'potion-warrior',
    baseCost: 3200,
  },
  {
    id: 'recharge',
    name: 'Potion de recharge',
    shortName: 'Recharge',
    description: '+20% énergie par rouleau pendant 10 minutes.',
    icon: '\u26a1',
    tone: 'potion-recharge',
    baseCost: 2800,
  },
  {
    id: 'architect',
    name: "Potion d'architecte",
    shortName: 'Architecte',
    description: '-15% sur le coût des bâtiments pendant 10 minutes.',
    icon: '\u{1f3d7}\ufe0f',
    tone: 'potion-architect',
    baseCost: 3600,
  },
]

export function createInitialPotionInventory(): PotionInventory {
  return POTION_IDS.reduce<PotionInventory>((inventory, potionId) => {
    inventory[potionId] = 0
    return inventory
  }, {} as PotionInventory)
}

export function createInitialActivePotions(): ActivePotions {
  return POTION_IDS.reduce<ActivePotions>((activePotions, potionId) => {
    activePotions[potionId] = null
    return activePotions
  }, {} as ActivePotions)
}

export function createInitialPotionPurchaseCounts(): PotionPurchaseCounts {
  return POTION_IDS.reduce<PotionPurchaseCounts>((purchaseCounts, potionId) => {
    purchaseCounts[potionId] = 0
    return purchaseCounts
  }, {} as PotionPurchaseCounts)
}

export function getPotionDefinition(potionId: PotionId): PotionDefinition {
  return potionDefinitions.find((potion) => potion.id === potionId) ?? potionDefinitions[0]
}

export function getPotionCost(potionId: PotionId, purchaseCount: number, villageLevel = 1): number {
  const definition = getPotionDefinition(potionId)
  const rawCost = definition.baseCost * 1.28 ** purchaseCount * Math.sqrt(Math.max(1, villageLevel))
  return Math.ceil(rawCost / 50) * 50
}

export function isPotionActive(activePotions: ActivePotions, potionId: PotionId, now = Date.now()): boolean {
  const endsAt = activePotions[potionId]
  return typeof endsAt === 'number' && endsAt > now
}

export function getPotionRemainingMs(activePotions: ActivePotions, potionId: PotionId, now = Date.now()): number {
  const endsAt = activePotions[potionId]
  return Math.max(0, (endsAt ?? 0) - now)
}

export function getActivePotionEffects(activePotions: ActivePotions, now = Date.now()): PotionEffects {
  return {
    coinChanceBonus: 0,
    bagChanceBonus: isPotionActive(activePotions, 'greed', now) ? 0.35 : 0,
    attackRaidChanceBonus: isPotionActive(activePotions, 'warrior', now) ? 0.35 : 0,
    energyChanceBonus: isPotionActive(activePotions, 'recharge', now) ? 0.2 : 0,
    buildingCostDiscount: isPotionActive(activePotions, 'architect', now) ? 0.15 : 0,
  }
}

export function getDiscountedBuildingCost(baseCost: number, activePotions: ActivePotions, now = Date.now()): number {
  const discount = getActivePotionEffects(activePotions, now).buildingCostDiscount
  return Math.max(1, Math.ceil(baseCost * (1 - discount)))
}

export function formatPotionTime(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}
