import type { ActiveFlashEvent, FlashEventId, GameReward } from '../types'

export const FLASH_EVENT_DURATION_MS = 60 * 60 * 1000

export interface FlashEventDefinition {
  id: FlashEventId
  name: string
  description: string
  icon: string
  tone: string
}

export const flashEventDefinitions: FlashEventDefinition[] = [
  {
    id: 'village-low-cost',
    name: 'Village low cost',
    description: '-30% sur les coûts de construction des bâtiments.',
    icon: '🏗️',
    tone: 'flash-builder',
  },
  {
    id: 'generous-chests',
    name: 'Coffres généreux',
    description: 'Les récompenses de tous les coffres sont doublées.',
    icon: '🎁',
    tone: 'flash-chests',
  },
  {
    id: 'quick-recharge',
    name: 'Recharge éclair',
    description: 'Chaque tour se recharge en 30 secondes.',
    icon: '⚡',
    tone: 'flash-recharge',
  },
  {
    id: 'cresus',
    name: 'Crésus',
    description: 'Tous les gains d’or sont doublés.',
    icon: '🪙',
    tone: 'flash-cresus',
  },
  {
    id: 'growth',
    name: 'Croissance',
    description: 'L’arbre royal se recharge 4x plus vite.',
    icon: '🌳',
    tone: 'flash-growth',
  },
]

export function getFlashEventDefinition(eventId: FlashEventId): FlashEventDefinition {
  return flashEventDefinitions.find((event) => event.id === eventId) ?? flashEventDefinitions[0]
}

export function createRandomFlashEvent(now = Date.now()): ActiveFlashEvent {
  const definition = flashEventDefinitions[Math.floor(Math.random() * flashEventDefinitions.length)]

  return {
    id: `${definition.id}-${now}`,
    eventId: definition.id,
    name: definition.name,
    description: definition.description,
    icon: definition.icon,
    startedAt: now,
    endsAt: now + FLASH_EVENT_DURATION_MS,
  }
}

export function syncActiveFlashEvent(activeFlashEvent: ActiveFlashEvent | undefined, now = Date.now()): ActiveFlashEvent {
  if (!activeFlashEvent || now >= activeFlashEvent.endsAt) {
    return createRandomFlashEvent(now)
  }

  const definition = getFlashEventDefinition(activeFlashEvent.eventId)

  return {
    ...activeFlashEvent,
    name: definition.name,
    description: definition.description,
    icon: definition.icon,
  }
}

export function isFlashEventActive(activeFlashEvent: ActiveFlashEvent | undefined, eventId: FlashEventId): boolean {
  return Boolean(activeFlashEvent && activeFlashEvent.eventId === eventId && Date.now() < activeFlashEvent.endsAt)
}

export function getFlashBuildingCostMultiplier(activeFlashEvent: ActiveFlashEvent | undefined): number {
  return isFlashEventActive(activeFlashEvent, 'village-low-cost') ? 0.7 : 1
}

export function getFlashSpinRegenInterval(baseIntervalMs: number, activeFlashEvent: ActiveFlashEvent | undefined): number {
  return isFlashEventActive(activeFlashEvent, 'quick-recharge') ? 30_000 : baseIntervalMs
}

export function getFlashRoyalTreeSpeedMultiplier(activeFlashEvent: ActiveFlashEvent | undefined): number {
  return isFlashEventActive(activeFlashEvent, 'growth') ? 4 : 1
}

export function applyFlashRewardEffects(reward: GameReward, activeFlashEvent: ActiveFlashEvent | undefined): GameReward {
  if (!isFlashEventActive(activeFlashEvent, 'cresus') || !reward.coins) {
    return reward
  }

  return {
    ...reward,
    coins: reward.coins * 2,
  }
}

export function applyFlashChestBonus<T extends GameReward & { potions?: number }>(
  reward: T,
  activeFlashEvent: ActiveFlashEvent | undefined,
): T {
  if (!isFlashEventActive(activeFlashEvent, 'generous-chests')) {
    return reward
  }

  return {
    ...reward,
    coins: reward.coins ? reward.coins * 2 : reward.coins,
    spins: reward.spins ? reward.spins * 2 : reward.spins,
    shields: reward.shields ? reward.shields * 2 : reward.shields,
    cards: reward.cards ? reward.cards * 2 : reward.cards,
    simpleChests: reward.simpleChests ? reward.simpleChests * 2 : reward.simpleChests,
    randomChests: reward.randomChests ? reward.randomChests * 2 : reward.randomChests,
    randomPotions: reward.randomPotions ? reward.randomPotions * 2 : reward.randomPotions,
    guaranteedCards: reward.guaranteedCards
      ? {
          common: reward.guaranteedCards.common ? reward.guaranteedCards.common * 2 : undefined,
          rare: reward.guaranteedCards.rare ? reward.guaranteedCards.rare * 2 : undefined,
          epic: reward.guaranteedCards.epic ? reward.guaranteedCards.epic * 2 : undefined,
          legendary: reward.guaranteedCards.legendary ? reward.guaranteedCards.legendary * 2 : undefined,
        }
      : undefined,
    chests: reward.chests
      ? {
          common: reward.chests.common ? reward.chests.common * 2 : undefined,
          rare: reward.chests.rare ? reward.chests.rare * 2 : undefined,
          epic: reward.chests.epic ? reward.chests.epic * 2 : undefined,
          legendary: reward.chests.legendary ? reward.chests.legendary * 2 : undefined,
          mythic: reward.chests.mythic ? reward.chests.mythic * 2 : undefined,
        }
      : undefined,
    potions: reward.potions ? reward.potions * 2 : reward.potions,
  }
}
