import type {
  BuildingId,
  BuildingLevels,
  MachineMultiplier,
  PotionEffects,
  RewardResult,
  SlotSymbol,
} from '../types'
import { scaleCoinsByVillage } from './economy'
export { cards, createInitialCards, getRandomCardId } from './cards'

export const INITIAL_SPINS = 50
export const MAX_SPINS = 50
export const MAX_SHIELDS = 3
export const SPIN_REGEN_INTERVAL_MS = 3 * 60 * 1000
export const BUILDING_MAX_LEVEL = 5
export const BUILDING_BASE_COST = 500
const BUILDING_LEVEL_COST_EXPONENT = 1.35
const BUILDING_VILLAGE_COST_EXPONENT = 2.6
export const MACHINE_MULTIPLIER: MachineMultiplier = 1
export const MACHINE_MULTIPLIERS: MachineMultiplier[] = [
  1,
  2,
  3,
  5,
  10,
  20,
  50,
  100,
  200,
  500,
  1000,
  2000,
  5000,
  10000,
  20000,
  50000,
  100000,
]
export const RAID_COIN_UNIT = 450
const ATTACK_REWARD_BASE = 2_500
const RAID_REWARD_BASE = 5_000

export const slotSymbols: SlotSymbol[] = [
  'coin',
  'bag',
  'hammer',
  'shovel',
  'shield',
  'lightning',
  'bomb',
]

export function getSlotSymbolsForContext(
  includeMachineEventSymbols = false,
  includeBossSymbol = false,
  machineEventSymbol: SlotSymbol = 'wheat',
): SlotSymbol[] {
  const contextualSymbols = [...slotSymbols]

  if (includeMachineEventSymbols) {
    contextualSymbols.push(machineEventSymbol)
  }

  if (includeBossSymbol) {
    contextualSymbols.push('boss')
  }

  return contextualSymbols
}

export const symbolLabels: Record<SlotSymbol, string> = {
  coin: 'Pièce',
  bag: 'Sac',
  hammer: 'Marteau',
  shovel: 'Pelle',
  shield: 'Bouclier',
  card: 'Carte',
  lightning: 'Énergie',
  bomb: 'Bombe',
  boss: 'Boss',
  anvil: 'Enclume',
  wheat: 'Epi de ble',
  dart: 'Flechette',
}

export const symbolIcons = {
  coin: '🪙',
  bag: '💰',
  hammer: '🔨',
  shovel: '⛏️',
  shield: '🛡️',
  card: '🃏',
  lightning: '⚡',
  bomb: '\u{1f4a3}',
  boss: '\u{1f451}',
  anvil: '\u2692\ufe0f',
} as Record<SlotSymbol, string>

symbolIcons.wheat = '🌾'
symbolIcons.dart = '\u{1f3af}'

export const buildings: Array<{ id: BuildingId; name: string; icon: string }> = [
  { id: 'house', name: 'Maison', icon: '🏠' },
  { id: 'tower', name: 'Tour', icon: '🗼' },
  { id: 'market', name: 'Marché', icon: '🏪' },
  { id: 'statue', name: 'Statue', icon: '🗿' },
  { id: 'wall', name: 'Muraille', icon: '🧱' },
]

export function createInitialBuildings(): BuildingLevels {
  return {
    house: 0,
    tower: 0,
    market: 0,
    statue: 0,
    wall: 0,
  }
}

export function getBuildingCost(buildingLevel: number, villageLevel: number): number {
  const rawCost =
    BUILDING_BASE_COST *
    Math.pow(buildingLevel + 1, BUILDING_LEVEL_COST_EXPONENT) *
    Math.pow(villageLevel, BUILDING_VILLAGE_COST_EXPONENT)

  return Math.ceil(rawCost / 100) * 100
}

export function canAdvanceVillage(buildingLevels: BuildingLevels): boolean {
  return buildings.every((building) => buildingLevels[building.id] >= BUILDING_MAX_LEVEL)
}

function getSymbolWeight(symbol: SlotSymbol, potionEffects?: PotionEffects): number {
  if (!potionEffects) {
    return 1
  }

  if (symbol === 'coin') {
    return 1 + potionEffects.coinChanceBonus
  }

  if (symbol === 'bag') {
    return 1 + potionEffects.bagChanceBonus
  }

  if (symbol === 'hammer' || symbol === 'shovel') {
    return 1 + potionEffects.attackRaidChanceBonus
  }

  if (symbol === 'lightning') {
    return 1 + potionEffects.energyChanceBonus
  }

  return 1
}

export function getRandomSlotSymbol(
  potionEffects?: PotionEffects,
  includeMachineEventSymbols = false,
  includeBossSymbol = false,
  machineEventSymbol: SlotSymbol = 'wheat',
): SlotSymbol {
  const availableSymbols = getSlotSymbolsForContext(includeMachineEventSymbols, includeBossSymbol, machineEventSymbol)
  const weightedSymbols = availableSymbols.map((symbol) => ({
    symbol,
    weight: getSymbolWeight(symbol, potionEffects),
  }))
  const totalWeight = weightedSymbols.reduce((total, item) => total + item.weight, 0)
  let roll = Math.random() * totalWeight

  for (const item of weightedSymbols) {
    roll -= item.weight

    if (roll <= 0) {
      return item.symbol
    }
  }

  return availableSymbols[availableSymbols.length - 1]
}

export function rollSlotSymbols(
  potionEffects?: PotionEffects,
  includeMachineEventSymbols = false,
  includeBossSymbol = false,
  machineEventSymbol: SlotSymbol = 'wheat',
): [SlotSymbol, SlotSymbol, SlotSymbol] {
  return [
    getRandomSlotSymbol(potionEffects, includeMachineEventSymbols, includeBossSymbol, machineEventSymbol),
    getRandomSlotSymbol(potionEffects, includeMachineEventSymbols, includeBossSymbol, machineEventSymbol),
    getRandomSlotSymbol(potionEffects, includeMachineEventSymbols, includeBossSymbol, machineEventSymbol),
  ]
}

export function getRaidCoins(machineMultiplier: MachineMultiplier = MACHINE_MULTIPLIER): number {
  const raidMultiplier = 5 + Math.floor(Math.random() * 6)
  return RAID_COIN_UNIT * machineMultiplier * raidMultiplier
}

function getNpcReward(
  symbolCount: number,
  baseReward: number,
  villageLevel: number,
  machineMultiplier: MachineMultiplier,
): number {
  const fullReward = scaleCoinsByVillage(baseReward, villageLevel) * machineMultiplier

  if (symbolCount >= 3) {
    return fullReward
  }

  if (symbolCount === 2) {
    return Math.floor(fullReward / 2)
  }

  return 0
}

function countSymbols(symbols: [SlotSymbol, SlotSymbol, SlotSymbol], target: SlotSymbol): number {
  return symbols.filter((symbol) => symbol === target).length
}

function getCoinReward(count: number, villageLevel: number): number {
  if (count >= 3) {
    return scaleCoinsByVillage(450, villageLevel)
  }

  if (count === 2) {
    return scaleCoinsByVillage(260, villageLevel)
  }

  if (count === 1) {
    return scaleCoinsByVillage(90, villageLevel)
  }

  return 0
}

function getBagReward(count: number, villageLevel: number): number {
  if (count >= 3) {
    return scaleCoinsByVillage(1500, villageLevel)
  }

  if (count === 2) {
    return scaleCoinsByVillage(750, villageLevel)
  }

  if (count === 1) {
    return scaleCoinsByVillage(350, villageLevel)
  }

  return 0
}

function getEnergyReward(
  count: number,
  machineMultiplier: MachineMultiplier = MACHINE_MULTIPLIER,
): number {
  if (count >= 3) {
    return 5 * machineMultiplier
  }

  if (count === 2) {
    return 2 * machineMultiplier
  }

  return 0
}

export function resolveReward(
  symbols: [SlotSymbol, SlotSymbol, SlotSymbol],
  machineMultiplier: MachineMultiplier = MACHINE_MULTIPLIER,
  villageLevel = 1,
): RewardResult {
  const [first, second, third] = symbols
  const isTriple = first === second && second === third
  const multiplierLabel = machineMultiplier > 1 ? ` x${machineMultiplier}` : ''
  const hammerCount = countSymbols(symbols, 'hammer')
  const shovelCount = countSymbols(symbols, 'shovel')
  const bombCount = countSymbols(symbols, 'bomb')

  if (bombCount >= 2) {
    return {
      coins: 0,
      spins: 0,
      shields: 0,
      message: bombCount >= 3 ? 'Explosion totale sur le village.' : 'Explosion sur un batiment.',
    }
  }

  if (isTriple && first === 'coin') {
    const coins = getCoinReward(3, villageLevel) * machineMultiplier
    return { coins, spins: 0, shields: 0, message: `Triple pièces${multiplierLabel} : +${coins} pièces.` }
  }

  if (isTriple && first === 'bag') {
    const coins = getBagReward(3, villageLevel) * machineMultiplier
    return { coins, spins: 0, shields: 0, message: `Triple sacs${multiplierLabel} : +${coins} pièces.` }
  }

  if (isTriple && first === 'hammer') {
    const coins = getNpcReward(3, ATTACK_REWARD_BASE, villageLevel, machineMultiplier)
    return {
      coins,
      spins: 0,
      shields: 0,
      npcEvent: 'attack',
      message: `Attaque PNJ reussie : +${coins} pieces.`,
    }
  }

  if (isTriple && first === 'shovel') {
    const coins = getNpcReward(3, RAID_REWARD_BASE, villageLevel, machineMultiplier)
    return {
      coins,
      spins: 0,
      shields: 0,
      npcEvent: 'raid',
      message: `Pillage PNJ reussi : +${coins} pieces.`,
    }
  }

  if (isTriple && first === 'shield') {
    return {
      coins: 0,
      spins: 0,
      shields: machineMultiplier,
      message: `Bouclier renforcé${multiplierLabel} : +${machineMultiplier} bouclier${
        machineMultiplier > 1 ? 's' : ''
      }.`,
    }
  }

  if (isTriple && first === 'card') {
    return {
      coins: 0,
      spins: 0,
      shields: 0,
      cardCount: machineMultiplier,
      message:
        machineMultiplier > 1
           ? `Nouvelles cartes x${machineMultiplier}.`
          : 'Nouvelle carte.',
    }
  }

  if (isTriple && first === 'lightning') {
    const spins = getEnergyReward(3, machineMultiplier)
    return { coins: 0, spins, shields: 0, message: `Triple énergie${multiplierLabel} : +${spins} tours.` }
  }

  if (hammerCount === 2) {
    const coins = getNpcReward(2, ATTACK_REWARD_BASE, villageLevel, machineMultiplier)
    return {
      coins,
      spins: 0,
      shields: 0,
      npcEvent: 'attack',
      message: `Attaque PNJ partielle : +${coins} pieces.`,
    }
  }

  if (shovelCount === 2) {
    const coins = getNpcReward(2, RAID_REWARD_BASE, villageLevel, machineMultiplier)
    return {
      coins,
      spins: 0,
      shields: 0,
      npcEvent: 'raid',
      message: `Pillage PNJ partiel : +${coins} pieces.`,
    }
  }

  const coinReward = getCoinReward(countSymbols(symbols, 'coin'), villageLevel) * machineMultiplier
  const bagReward = getBagReward(countSymbols(symbols, 'bag'), villageLevel) * machineMultiplier
  const energyReward = getEnergyReward(countSymbols(symbols, 'lightning'), machineMultiplier)
  const coins = coinReward + bagReward

  if (coins > 0 || energyReward > 0) {
    const rewards = [
      coins > 0 ? `+${coins} pièces` : null,
      energyReward > 0 ? `+${energyReward} tour${energyReward > 1 ? 's' : ''}` : null,
    ].filter((part): part is string => part !== null)

    return {
      coins,
      spins: energyReward,
      shields: 0,
      message: `Symboles gagnants${multiplierLabel} : ${rewards.join(' et ')}.`,
    }
  }

  const fallbackCoins = 100 * machineMultiplier

  return {
    coins: fallbackCoins,
    spins: 0,
    shields: 0,
    message: `Petit gain royal${multiplierLabel} : +${fallbackCoins} pièces.`,
  }
}
