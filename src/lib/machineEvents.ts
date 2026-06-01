import type {
  ActiveMachineEvent,
  GameReward,
  MachineEventId,
  MachineEventMilestone,
  MachineMultiplier,
  SlotSymbol,
} from '../types'
import { scaleCoinsPerVillageReward } from './economy'

export const MACHINE_EVENT_DURATION_MS = 72 * 60 * 60 * 1000
const HARVEST_MILESTONE_POINT_MULTIPLIER = 10

export interface MachineEventDefinition {
  id: MachineEventId
  name: string
  description: string
  icon: string
  milestones: MachineEventMilestone[]
}

const harvestRewards: Array<[number, GameReward]> = [
  [10, { coinsPerVillageLevel: 5_000 }],
  [25, { spins: 150 }],
  [45, { cards: 2 }],
  [70, { coinsPerVillageLevel: 10_000 }],
  [100, { simpleChests: 1 }],
  [140, { spins: 250 }],
  [190, { cards: 3 }],
  [250, { coinsPerVillageLevel: 15_000 }],
  [320, { spins: 400 }],
  [400, { simpleChests: 1 }],
  [500, { coinsPerVillageLevel: 25_000 }],
  [620, { cards: 4 }],
  [760, { spins: 650 }],
  [920, { coinsPerVillageLevel: 35_000 }],
  [1_100, { chests: { rare: 1 } }],
  [1_320, { cards: 5 }],
  [1_580, { coinsPerVillageLevel: 50_000 }],
  [1_880, { spins: 1_000 }],
  [2_220, { guaranteedCards: { rare: 1 } }],
  [2_600, { chests: { rare: 1 } }],
  [3_020, { coinsPerVillageLevel: 75_000 }],
  [3_480, { spins: 1_500 }],
  [3_980, { cards: 6 }],
  [4_520, { coinsPerVillageLevel: 100_000 }],
  [5_100, { chests: { rare: 1 } }],
  [5_730, { cards: 8 }],
  [6_420, { spins: 2_500 }],
  [7_170, { coinsPerVillageLevel: 150_000 }],
  [7_980, { guaranteedCards: { rare: 2 } }],
  [8_860, { chests: { epic: 1 } }],
  [9_820, { coinsPerVillageLevel: 250_000 }],
  [10_860, { spins: 4_000 }],
  [11_990, { cards: 10 }],
  [13_220, { coinsPerVillageLevel: 400_000 }],
  [14_560, { chests: { epic: 1 } }],
  [16_020, { guaranteedCards: { epic: 1 } }],
  [17_610, { spins: 6_500 }],
  [19_340, { coinsPerVillageLevel: 600_000 }],
  [21_220, { cards: 12 }],
  [23_260, { chests: { epic: 1 } }],
  [25_480, { coinsPerVillageLevel: 1_000_000 }],
  [27_900, { spins: 10_000 }],
  [30_530, { guaranteedCards: { epic: 2 } }],
  [33_390, { coinsPerVillageLevel: 1_500_000 }],
  [36_500, { chests: { legendary: 1 } }],
  [39_880, { cards: 15 }],
  [43_560, { spins: 18_000 }],
  [47_570, { coinsPerVillageLevel: 2_500_000 }],
  [51_950, { guaranteedCards: { legendary: 1 } }],
  [56_750, { chests: { legendary: 1 }, spins: 35_000 }],
]

const forgeRewards: Array<[number, GameReward]> = harvestRewards.map(([points, reward], index) => {
  const level = index + 1

  if (level % 5 === 0) {
    return [Math.round(points * 1.25), { coinsPerVillageLevel: 35_000 * level, randomChests: 1 + Math.floor(level / 10) }]
  }

  if (level % 5 === 1) {
    return [Math.round(points * 1.25), { coinsPerVillageLevel: 20_000 * level }]
  }

  if (level % 5 === 2) {
    return [Math.round(points * 1.25), { spins: 180 * level }]
  }

  if (level % 5 === 3) {
    return [Math.round(points * 1.25), { cards: 2 + Math.floor(level / 4) }]
  }

  return [Math.round(points * 1.25), reward.chests ? reward : { randomPotions: 1 + Math.floor(level / 12), randomChests: 1 }]
})

function addKingTokenOnMilestone(level: number, reward: GameReward): GameReward {
  return level % 10 === 0 ? { ...reward, kingTokens: (reward.kingTokens ?? 0) + 1 } : reward
}

export const harvestFestivalDefinition: MachineEventDefinition = {
  id: 'harvest-festival',
  name: 'Festival des recoltes',
  description: 'Les epis de ble sur les rouleaux donnent des Points de Recolte.',
  icon: '🌾',
  milestones: harvestRewards.map(([points, reward], index) => ({
    level: index + 1,
    points: points * HARVEST_MILESTONE_POINT_MULTIPLIER,
    reward: addKingTokenOnMilestone(index + 1, reward),
  })),
}

export const forgeTitansDefinition: MachineEventDefinition = {
  id: 'forge-titans',
  name: 'Forge des Titans',
  description: 'Les enclumes sur les rouleaux donnent des Points de Forge pour attiser le brasier titan.',
  icon: '\u2692\ufe0f',
  milestones: forgeRewards.map(([points, reward], index) => ({
    level: index + 1,
    points: points * HARVEST_MILESTONE_POINT_MULTIPLIER,
    reward: addKingTokenOnMilestone(index + 1, reward),
  })),
}

export const machineEventDefinitions: MachineEventDefinition[] = [
  harvestFestivalDefinition,
  forgeTitansDefinition,
]

export function getMachineEventDefinition(eventId: MachineEventId): MachineEventDefinition {
  return machineEventDefinitions.find((event) => event.id === eventId) ?? harvestFestivalDefinition
}

export function getMachineEventSlotSymbol(eventId: MachineEventId): SlotSymbol {
  return eventId === 'forge-titans' ? 'anvil' : 'wheat'
}

function getMilestoneLevelFromClaimedPoints(claimedPoints: number): number | undefined {
  const currentIndex = harvestFestivalDefinition.milestones.findIndex((milestone) => milestone.points === claimedPoints)

  if (currentIndex >= 0) {
    return currentIndex + 1
  }

  const historicalMultipliers = [20, 4]
  const historicalIndex = harvestRewards.findIndex(([basePoints]) =>
    historicalMultipliers.some((multiplier) => claimedPoints === basePoints * multiplier),
  )

  return historicalIndex >= 0 ? historicalIndex + 1 : undefined
}

export function getClaimedMachineEventLevels(activeMachineEvent: ActiveMachineEvent): number[] {
  const explicitLevels = activeMachineEvent.claimedMilestoneLevels ?? []
  const migratedLevels = (activeMachineEvent.claimedMilestones ?? [])
    .map(getMilestoneLevelFromClaimedPoints)
    .filter((level): level is number => typeof level === 'number')

  return [...new Set([...explicitLevels, ...migratedLevels])]
}

export function isMachineEventMilestoneClaimed(
  activeMachineEvent: ActiveMachineEvent,
  milestone: MachineEventMilestone,
): boolean {
  return getClaimedMachineEventLevels(activeMachineEvent).includes(milestone.level)
}

export function createHarvestFestivalEvent(now = Date.now()): ActiveMachineEvent {
  return createMachineEvent('harvest-festival', now)
}

export function createRandomMachineEvent(now = Date.now()): ActiveMachineEvent {
  const definition = machineEventDefinitions[Math.floor(Math.random() * machineEventDefinitions.length)]
  return createMachineEvent(definition.id, now)
}

function createMachineEvent(eventId: MachineEventId, now = Date.now()): ActiveMachineEvent {
  const definition = getMachineEventDefinition(eventId)

  return {
    id: `${definition.id}-${now}`,
    eventId: definition.id,
    name: definition.name,
    startedAt: now,
    endsAt: now + MACHINE_EVENT_DURATION_MS,
    points: 0,
    claimedMilestones: [],
    claimedMilestoneLevels: [],
  }
}

export function syncActiveMachineEvent(
  activeMachineEvent: ActiveMachineEvent | null | undefined,
  now = Date.now(),
): ActiveMachineEvent | null {
  if (!activeMachineEvent || now >= activeMachineEvent.endsAt) {
    return createRandomMachineEvent(now)
  }

  const definition = getMachineEventDefinition(activeMachineEvent.eventId)
  const claimedLevels = getClaimedMachineEventLevels(activeMachineEvent)

  return {
    ...activeMachineEvent,
    name: definition.name,
    claimedMilestoneLevels: claimedLevels,
    claimedMilestones: claimedLevels
      .map((level) => definition.milestones[level - 1]?.points)
      .filter((points): points is number => typeof points === 'number'),
  }
}

export function getMachineEventPointsForSymbols(
  eventId: MachineEventId,
  symbols: [SlotSymbol, SlotSymbol, SlotSymbol],
  machineMultiplier: MachineMultiplier,
): { symbolCount: number; points: number } {
  const eventSymbol = getMachineEventSlotSymbol(eventId)
  const symbolCount = symbols.filter((symbol) => symbol === eventSymbol).length
  const basePoints = symbolCount === 3 ? 25 : symbolCount === 2 ? 5 : symbolCount === 1 ? 1 : 0

  return {
    symbolCount,
    points: basePoints * machineMultiplier,
  }
}

export function getHarvestPointsForSymbols(
  symbols: [SlotSymbol, SlotSymbol, SlotSymbol],
  machineMultiplier: MachineMultiplier,
): { wheatCount: number; points: number } {
  const result = getMachineEventPointsForSymbols('harvest-festival', symbols, machineMultiplier)

  return {
    wheatCount: result.symbolCount,
    points: result.points,
  }
}

export function getNextMachineEventMilestone(
  activeMachineEvent: ActiveMachineEvent,
): MachineEventMilestone | undefined {
  return getMachineEventDefinition(activeMachineEvent.eventId).milestones.find(
   (milestone) => !isMachineEventMilestoneClaimed(activeMachineEvent, milestone),
  )
}

export function resolveVillageScaledReward(reward: GameReward, villageLevel: number): GameReward {
  const { coinsPerVillageLevel = 0, ...rest } = reward

  if (coinsPerVillageLevel <= 0) {
    return rest
  }

  return {
    ...rest,
    coins: (rest.coins ?? 0) + scaleCoinsPerVillageReward(coinsPerVillageLevel, villageLevel),
  }
}
