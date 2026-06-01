import type { ActiveEvent, EventId, EventMilestone, GameReward, RewardResult } from '../types'

export const EVENT_DURATION_MS = 60 * 60 * 1000

export interface EventDefinition {
  id: EventId
  name: string
  description: string
  icon: string
  tone: string
  milestones: EventMilestone[]
}

function multiplyEventReward(reward: GameReward, multiplier: number): GameReward {
  return {
    coins: reward.coins ? reward.coins * multiplier : undefined,
    coinsPerVillageLevel: reward.coinsPerVillageLevel ? reward.coinsPerVillageLevel * multiplier : undefined,
    spins: reward.spins ? reward.spins * multiplier : undefined,
    shields: reward.shields ? reward.shields * multiplier : undefined,
    cards: reward.cards ? reward.cards * multiplier : undefined,
    simpleChests: reward.simpleChests ? reward.simpleChests * multiplier : undefined,
    randomChests: reward.randomChests ? reward.randomChests * multiplier : undefined,
    randomPotions: reward.randomPotions ? reward.randomPotions * multiplier : undefined,
    guaranteedCards: reward.guaranteedCards
      ? {
          common: reward.guaranteedCards.common ? reward.guaranteedCards.common * multiplier : undefined,
          rare: reward.guaranteedCards.rare ? reward.guaranteedCards.rare * multiplier : undefined,
          epic: reward.guaranteedCards.epic ? reward.guaranteedCards.epic * multiplier : undefined,
          legendary: reward.guaranteedCards.legendary ? reward.guaranteedCards.legendary * multiplier : undefined,
        }
      : undefined,
    chests: reward.chests
      ? {
          common: reward.chests.common ? reward.chests.common * multiplier : undefined,
          rare: reward.chests.rare ? reward.chests.rare * multiplier : undefined,
          epic: reward.chests.epic ? reward.chests.epic * multiplier : undefined,
          legendary: reward.chests.legendary ? reward.chests.legendary * multiplier : undefined,
          mythic: reward.chests.mythic ? reward.chests.mythic * multiplier : undefined,
        }
      : undefined,
  }
}

function multiplyMilestoneRewards(milestones: EventMilestone[]): EventMilestone[] {
  return milestones.map((milestone) => ({
    ...milestone,
    reward: multiplyEventReward(milestone.reward, 6),
  }))
}

export const eventDefinitions: EventDefinition[] = [
  {
    id: 'spin-rush',
    name: 'Ruée des Tours',
    description: 'Chaque spin donne des points. Les gros gains donnent un bonus.',
    icon: '⚡',
    tone: 'event-spin-rush',
    milestones: multiplyMilestoneRewards([
      { points: 10, reward: { coins: 1000 } },
      { points: 25, reward: { spins: 5 } },
      { points: 50, reward: { randomChests: 1 } },
      { points: 100, reward: { coins: 10000 } },
      { points: 150, reward: { spins: 20 } },
    ]),
  },
  {
    id: 'raid-rider',
    name: 'Raid Rider',
    description: 'Les raids donnent des points. Plus le raid est gros, plus le score monte.',
    icon: '⛏️',
    tone: 'event-raid-rider',
    milestones: multiplyMilestoneRewards([
      { points: 10, reward: { spins: 15 } },
      { points: 30, reward: { randomChests: 1 } },
      { points: 65, reward: { randomPotions: 2 } },
      { points: 120, reward: { cards: 4 } },
      { points: 220, reward: { spins: 120, randomChests: 2 } },
    ]),
  },
  {
    id: 'attack-madness',
    name: 'Attack Madness',
    description: 'Les attaques donnent des points. Les attaques parfaites donnent un bonus.',
    icon: '🔨',
    tone: 'event-attack-madness',
    milestones: multiplyMilestoneRewards([
      { points: 10, reward: { spins: 10 } },
      { points: 25, reward: { cards: 2 } },
      { points: 50, reward: { randomChests: 1 } },
      { points: 90, reward: { randomPotions: 3 } },
      { points: 150, reward: { spins: 100, cards: 5 } },
    ]),
  },
  {
    id: 'village-builder',
    name: 'Village Builder',
    description: 'Chaque amélioration donne des points. Finir un village déclenche un gros bonus.',
    icon: '🏰',
    tone: 'event-village-builder',
    milestones: multiplyMilestoneRewards([
      { points: 5, reward: { coins: 5000 } },
      { points: 15, reward: { randomChests: 1 } },
      { points: 30, reward: { spins: 40 } },
      { points: 55, reward: { randomPotions: 3 } },
      { points: 95, reward: { coins: 50000, randomChests: 2, spins: 100 } },
    ]),
  },
  {
    id: 'boss-hunter',
    name: 'Chasseur de Boss',
    description: 'Les degats infliges aux boss donnent des points. Vaincre un boss declenche un gros bonus.',
    icon: '\u{1f451}',
    tone: 'event-boss-hunter',
    milestones: multiplyMilestoneRewards([
      { points: 25, reward: { spins: 20 } },
      { points: 70, reward: { cards: 3 } },
      { points: 150, reward: { randomChests: 1 } },
      { points: 280, reward: { coinsPerVillageLevel: 20_000, randomPotions: 2 } },
      { points: 500, reward: { spins: 150, randomChests: 2, guaranteedCards: { rare: 1 } } },
    ]),
  },
]

export const spinRushMilestones = eventDefinitions[0].milestones

export function getEventDefinition(eventId: EventId): EventDefinition {
  return eventDefinitions.find((event) => event.id === eventId) ?? eventDefinitions[0]
}

export function createRandomEvent(now = Date.now()): ActiveEvent {
  const definition = eventDefinitions[Math.floor(Math.random() * eventDefinitions.length)]

  return {
    id: `${definition.id}-${now}`,
    eventId: definition.id,
    name: definition.name,
    startedAt: now,
    endsAt: now + EVENT_DURATION_MS,
    points: 0,
    claimedMilestones: [],
  }
}

export function syncActiveEvent(activeEvent: ActiveEvent | undefined, now = Date.now()): ActiveEvent {
  if (!activeEvent || now >= activeEvent.endsAt) {
    return createRandomEvent(now)
  }

  if (!activeEvent.eventId) {
    return {
      ...activeEvent,
      eventId: 'spin-rush',
      name: 'Ruée des Tours',
      endsAt: Math.min(activeEvent.endsAt, activeEvent.startedAt + EVENT_DURATION_MS),
    }
  }

  return activeEvent
}

export function getEventPointsForSpin(reward: RewardResult, eventId: EventId): number {
  if (eventId === 'spin-rush') {
    if (reward.npcEvent === 'raid') {
      return 7
    }

    if (reward.npcEvent === 'attack') {
      return 5
    }

    if (reward.coins >= 2000 || reward.spins >= 5) {
      return 10
    }

    return 1
  }

  if (eventId === 'raid-rider') {
    return reward.npcEvent === 'raid' ? Math.max(5, Math.floor(reward.coins / 1000)) : 0
  }

  if (eventId === 'attack-madness') {
    return reward.npcEvent === 'attack' ? 20 : 0
  }

  return 0
}

export function getBossHunterDamagePoints(damage: number, defeated: boolean): number {
  if (damage <= 0) {
    return 0
  }

  return Math.max(1, Math.floor(damage / 20)) + (defeated ? 75 : 0)
}

export function getVillageBuilderUpgradePoints(): number {
  return 3
}

export function getVillageBuilderCompletePoints(): number {
  return 35
}
