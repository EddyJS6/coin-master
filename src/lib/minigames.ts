import type { ActiveMiniGame, GameReward, MiniGameBalloon, MiniGameId } from '../types'

export const HAPPY_BALLOONS_DURATION_MS = 5 * 24 * 60 * 60 * 1000
export const FREE_DART_INTERVAL_MS = 60 * 60 * 1000
export const HAPPY_BALLOONS_MAX_LEVEL = 50
export const GEM_MINE_MAX_LEVEL = 50
export const BONUS_DART_SPIN_TARGET = 1_000

export interface MiniGameDefinition {
  id: MiniGameId
  name: string
  description: string
  icon: string
}

export const happyBalloonsDefinition: MiniGameDefinition = {
  id: 'happy-balloons',
  name: 'Ballons Joyeux',
  description: 'Eclate des ballons avec des flechettes et trouve le jackpot cache.',
  icon: '\u{1f388}',
}

export const gemMineDefinition: MiniGameDefinition = {
  id: 'gem-mine',
  name: 'Mine des Gemmes',
  description: 'Casse des blocs avec des pioches et trouve la gemme royale de chaque niveau.',
  icon: '\u{1f48e}',
}

export const miniGameDefinitions: MiniGameDefinition[] = [
  happyBalloonsDefinition,
  gemMineDefinition,
]

const happyBalloonsJackpots: GameReward[] = [
  { spins: 50, coinsPerVillageLevel: 25_000, cards: 2, chests: { common: 1 } },
  { spins: 75, coinsPerVillageLevel: 40_000, cards: 2, chests: { common: 1 } },
  { spins: 125, coinsPerVillageLevel: 60_000, cards: 3, chests: { common: 1 } },
  { spins: 200, coinsPerVillageLevel: 90_000, cards: 3, chests: { common: 1 } },
  { spins: 300, coinsPerVillageLevel: 125_000, cards: 4, chests: { rare: 1 } },
  { spins: 450, coinsPerVillageLevel: 180_000, cards: 5, chests: { rare: 1 } },
  { spins: 650, coinsPerVillageLevel: 250_000, cards: 6, chests: { rare: 1 } },
  { spins: 900, coinsPerVillageLevel: 350_000, cards: 7, chests: { rare: 1 } },
  { spins: 1_250, coinsPerVillageLevel: 500_000, cards: 8, chests: { rare: 1, common: 1 } },
  { spins: 1_750, coinsPerVillageLevel: 750_000, cards: 10, chests: { epic: 1 } },
  { spins: 2_200, coinsPerVillageLevel: 1_000_000, cards: 12, chests: { epic: 1 } },
  { spins: 3_100, coinsPerVillageLevel: 1_500_000, cards: 14, chests: { epic: 1 } },
  { spins: 4_200, coinsPerVillageLevel: 2_200_000, cards: 16, chests: { epic: 1 } },
  { spins: 5_200, coinsPerVillageLevel: 3_000_000, cards: 18, chests: { epic: 1, rare: 1 } },
  { spins: 6_500, coinsPerVillageLevel: 4_000_000, cards: 20, chests: { legendary: 1 } },
  { spins: 7_800, coinsPerVillageLevel: 5_500_000, cards: 24, chests: { legendary: 1 } },
  { spins: 9_600, coinsPerVillageLevel: 7_500_000, cards: 28, chests: { legendary: 1, epic: 1 } },
  { spins: 11_000, coinsPerVillageLevel: 10_000_000, cards: 34, chests: { legendary: 2 } },
  { spins: 13_000, coinsPerVillageLevel: 15_000_000, cards: 42, chests: { legendary: 2, epic: 1 } },
  { spins: 16_000, coinsPerVillageLevel: 25_000_000, cards: 60, chests: { legendary: 3, epic: 1 } },
  { spins: 20_000, coinsPerVillageLevel: 40_000_000, cards: 75, chests: { legendary: 3, epic: 2 } },
  { spins: 24_000, coinsPerVillageLevel: 55_000_000, cards: 90, chests: { legendary: 4, epic: 2 } },
  { spins: 28_000, coinsPerVillageLevel: 75_000_000, cards: 110, chests: { legendary: 4, epic: 3 } },
  { spins: 32_000, coinsPerVillageLevel: 100_000_000, cards: 135, chests: { legendary: 5, epic: 3 } },
  { spins: 37_000, coinsPerVillageLevel: 135_000_000, cards: 165, chests: { legendary: 5, epic: 4 } },
  { spins: 42_000, coinsPerVillageLevel: 180_000_000, cards: 200, chests: { legendary: 6, epic: 4 } },
  { spins: 48_000, coinsPerVillageLevel: 240_000_000, cards: 240, chests: { legendary: 6, epic: 5 } },
  { spins: 54_000, coinsPerVillageLevel: 320_000_000, cards: 285, chests: { legendary: 7, epic: 5 } },
  { spins: 61_000, coinsPerVillageLevel: 425_000_000, cards: 335, chests: { legendary: 8, epic: 5 } },
  { spins: 69_000, coinsPerVillageLevel: 560_000_000, cards: 395, chests: { legendary: 8, epic: 6 } },
  { spins: 77_000, coinsPerVillageLevel: 740_000_000, cards: 465, chests: { legendary: 9, epic: 6 } },
  { spins: 86_000, coinsPerVillageLevel: 980_000_000, cards: 545, chests: { legendary: 10, epic: 6 } },
  { spins: 96_000, coinsPerVillageLevel: 1_300_000_000, cards: 635, chests: { legendary: 11, epic: 7 } },
  { spins: 107_000, coinsPerVillageLevel: 1_700_000_000, cards: 740, chests: { legendary: 12, epic: 7 } },
  { spins: 119_000, coinsPerVillageLevel: 2_250_000_000, cards: 860, chests: { legendary: 13, epic: 8 } },
  { spins: 132_000, coinsPerVillageLevel: 2_950_000_000, cards: 1_000, chests: { legendary: 14, epic: 8 } },
  { spins: 146_000, coinsPerVillageLevel: 3_850_000_000, cards: 1_160, chests: { legendary: 15, epic: 9 } },
  { spins: 161_000, coinsPerVillageLevel: 5_000_000_000, cards: 1_340, chests: { legendary: 16, epic: 10 } },
  { spins: 177_000, coinsPerVillageLevel: 6_500_000_000, cards: 1_550, chests: { legendary: 18, epic: 10 } },
  { spins: 194_000, coinsPerVillageLevel: 8_400_000_000, cards: 1_800, chests: { legendary: 20, epic: 11 } },
  { spins: 212_000, coinsPerVillageLevel: 10_800_000_000, cards: 2_075, chests: { legendary: 22, epic: 12 } },
  { spins: 231_000, coinsPerVillageLevel: 13_800_000_000, cards: 2_400, chests: { legendary: 24, epic: 13 } },
  { spins: 251_000, coinsPerVillageLevel: 17_500_000_000, cards: 2_760, chests: { legendary: 26, epic: 14 } },
  { spins: 272_000, coinsPerVillageLevel: 22_000_000_000, cards: 3_180, chests: { legendary: 28, epic: 15 } },
  { spins: 294_000, coinsPerVillageLevel: 27_500_000_000, cards: 3_660, chests: { legendary: 30, epic: 16 } },
  { spins: 318_000, coinsPerVillageLevel: 34_000_000_000, cards: 4_210, chests: { legendary: 33, epic: 17 } },
  { spins: 344_000, coinsPerVillageLevel: 42_000_000_000, cards: 4_840, chests: { legendary: 36, epic: 18 } },
  { spins: 372_000, coinsPerVillageLevel: 52_000_000_000, cards: 5_560, chests: { legendary: 40, epic: 20 } },
  { spins: 405_000, coinsPerVillageLevel: 64_000_000_000, cards: 6_400, chests: { legendary: 45, epic: 22 } },
  { spins: 450_000, coinsPerVillageLevel: 80_000_000_000, cards: 7_500, chests: { legendary: 50, epic: 25 } },
]

const chestVariants: Array<GameReward['chests']> = [
  { common: 1 },
  { common: 2 },
  { rare: 1 },
  { rare: 2 },
  { epic: 1 },
  { common: 1, rare: 1 },
  { common: 3 },
  { epic: 1, common: 1 },
  { rare: 1, epic: 1 },
  { legendary: 1 },
  { mythic: 1 },
]

function roundHundreds(value: number): number {
  return Math.ceil(value / 100) * 100
}

function scaleChestAmounts(chests: GameReward['chests']): GameReward['chests'] {
  if (!chests) {
    return chests
  }

  return {
    common: chests.common ? Math.min(2, chests.common) : undefined,
    rare: chests.rare ? Math.min(1, chests.rare) : undefined,
    epic: chests.epic ? Math.min(1, chests.epic) : undefined,
    legendary: chests.legendary ? 1 : undefined,
    mythic: chests.mythic ? 1 : undefined,
  }
}

function balanceMiniGameReward(reward: GameReward): GameReward {
  return {
    ...reward,
    coinsPerVillageLevel: reward.coinsPerVillageLevel
      ? Math.max(500, roundHundreds(reward.coinsPerVillageLevel * 0.08))
      : reward.coinsPerVillageLevel,
    spins: reward.spins ? Math.max(5, Math.floor(reward.spins * 0.45)) : reward.spins,
    cards: reward.cards ? Math.max(1, Math.ceil(reward.cards * 0.35)) : reward.cards,
    randomChests: reward.randomChests ? Math.min(2, Math.ceil(reward.randomChests * 0.5)) : reward.randomChests,
    randomPotions: reward.randomPotions ? Math.min(3, reward.randomPotions) : reward.randomPotions,
    chests: scaleChestAmounts(reward.chests),
  }
}

function addKingTokenOnMilestone(level: number, reward: GameReward): GameReward {
  return level % 10 === 0 ? { ...reward, kingTokens: (reward.kingTokens ?? 0) + 1 } : reward
}

function createIntermediateReward(level: number, index: number): GameReward {
  const tier = Math.floor(index / 5)

  if (index % 5 === 0) {
    return {
      coinsPerVillageLevel: roundHundreds(4_000 + level * 1_350 + tier * (2_500 + level * 180)),
    }
  }

  if (index % 5 === 1) {
    return {
      spins: 20 + level * 9 + tier * (16 + level),
    }
  }

  if (index % 5 === 2) {
    return {
      cards: 1 + Math.ceil(level / 4) + tier,
    }
  }

  if (index % 5 === 3) {
    return {
      chests: chestVariants[tier % chestVariants.length],
    }
  }

  return {
    randomPotions: 1 + tier,
  }
}

export function getHappyBalloonsBalloonCount(level: number): number {
  return 4 + (level - 1) * 2
}

export function getHappyBalloonsJackpotReward(level: number): GameReward {
  return addKingTokenOnMilestone(
    level,
    balanceMiniGameReward(happyBalloonsJackpots[Math.max(0, Math.min(HAPPY_BALLOONS_MAX_LEVEL - 1, level - 1))]),
  )
}

export function getGemMineBlockCount(level: number): number {
  return 9 + Math.ceil(level * 1.35)
}

export function getGemMineJackpotReward(level: number): GameReward {
  const cappedLevel = Math.max(1, Math.min(GEM_MINE_MAX_LEVEL, level))
  const reward: GameReward = {
    spins: 120 + cappedLevel * 95,
    coinsPerVillageLevel: 75_000 * cappedLevel,
    cards: 3 + Math.ceil(cappedLevel / 2),
    randomChests: 1 + Math.floor(cappedLevel / 8),
  }

  if (cappedLevel >= 15) {
    reward.chests = { rare: 1 }
  }

  if (cappedLevel >= 30) {
    reward.chests = { epic: 1 }
  }

  if (cappedLevel >= 45) {
    reward.chests = { legendary: 1 }
    reward.guaranteedCards = { epic: 1 }
  }

  if (cappedLevel >= 50) {
    reward.chests = { mythic: 1 }
    reward.guaranteedCards = { legendary: 1 }
  }

  return addKingTokenOnMilestone(cappedLevel, balanceMiniGameReward(reward))
}

export function createHappyBalloonsLevel(level: number): MiniGameBalloon[] {
  const balloonCount = getHappyBalloonsBalloonCount(level)
  const jackpotIndex = Math.floor(Math.random() * balloonCount)

  return Array.from({ length: balloonCount }, (_, index) => ({
    id: `happy-balloons-${level}-${index}-${Math.random().toString(36).slice(2, 8)}`,
    reward: index === jackpotIndex ? getHappyBalloonsJackpotReward(level) : balanceMiniGameReward(createIntermediateReward(level, index)),
    isJackpot: index === jackpotIndex,
    popped: false,
  }))
}

export function createGemMineLevel(level: number): MiniGameBalloon[] {
  const blockCount = getGemMineBlockCount(level)
  const jackpotIndex = Math.floor(Math.random() * blockCount)

  return Array.from({ length: blockCount }, (_, index) => ({
    id: `gem-mine-${level}-${index}-${Math.random().toString(36).slice(2, 8)}`,
    reward: index === jackpotIndex ? getGemMineJackpotReward(level) : balanceMiniGameReward(createIntermediateReward(level + 8, index)),
    isJackpot: index === jackpotIndex,
    popped: false,
  }))
}

export function createHappyBalloonsGame(now = Date.now()): ActiveMiniGame {
  return {
    id: `happy-balloons-${now}`,
    eventId: 'happy-balloons',
    name: happyBalloonsDefinition.name,
    startedAt: now,
    endsAt: now + HAPPY_BALLOONS_DURATION_MS,
    level: 1,
    freeDarts: 1,
    bonusDarts: 0,
    spinDartProgress: 0,
    lastFreeDartAt: now,
    balloons: createHappyBalloonsLevel(1),
    completed: false,
  }
}

export function createGemMineGame(now = Date.now()): ActiveMiniGame {
  return {
    id: `gem-mine-${now}`,
    eventId: 'gem-mine',
    name: gemMineDefinition.name,
    startedAt: now,
    endsAt: now + HAPPY_BALLOONS_DURATION_MS,
    level: 1,
    freeDarts: 1,
    bonusDarts: 0,
    spinDartProgress: 0,
    lastFreeDartAt: now,
    balloons: createGemMineLevel(1),
    completed: false,
  }
}

export function createRandomMiniGame(now = Date.now()): ActiveMiniGame {
  const definition = miniGameDefinitions[Math.floor(Math.random() * miniGameDefinitions.length)]
  return definition.id === 'gem-mine' ? createGemMineGame(now) : createHappyBalloonsGame(now)
}

function getMiniGameMaxLevel(activeMiniGame: ActiveMiniGame): number {
  return activeMiniGame.eventId === 'gem-mine' ? GEM_MINE_MAX_LEVEL : HAPPY_BALLOONS_MAX_LEVEL
}

export function createMiniGameLevel(eventId: MiniGameId, level: number): MiniGameBalloon[] {
  return eventId === 'gem-mine' ? createGemMineLevel(level) : createHappyBalloonsLevel(level)
}

export function syncActiveMiniGame(
  activeMiniGame: ActiveMiniGame | null | undefined,
  now = Date.now(),
): ActiveMiniGame | null {
  if (!activeMiniGame || now >= activeMiniGame.endsAt) {
    return createRandomMiniGame(now)
  }

  const normalizedMiniGame = {
    ...activeMiniGame,
    spinDartProgress: activeMiniGame.spinDartProgress ?? 0,
  }

  if (normalizedMiniGame.completed && normalizedMiniGame.level < getMiniGameMaxLevel(normalizedMiniGame)) {
    const nextLevel = normalizedMiniGame.level + 1

    return {
      ...normalizedMiniGame,
      level: nextLevel,
      balloons: createMiniGameLevel(normalizedMiniGame.eventId, nextLevel),
      completed: false,
    }
  }

  if (normalizedMiniGame.completed || normalizedMiniGame.freeDarts >= 1) {
    return normalizedMiniGame
  }

  if (now - normalizedMiniGame.lastFreeDartAt < FREE_DART_INTERVAL_MS) {
    return normalizedMiniGame
  }

  return {
    ...normalizedMiniGame,
    freeDarts: 1,
    lastFreeDartAt: now,
  }
}

export function getDartsForSpinProgress(
  currentProgress: number,
  spins: number,
): { progress: number; darts: number } {
  const totalProgress = currentProgress + spins

  return {
    progress: totalProgress % BONUS_DART_SPIN_TARGET,
    darts: Math.floor(totalProgress / BONUS_DART_SPIN_TARGET),
  }
}

export function getMiniGameTimeRemaining(activeMiniGame: ActiveMiniGame, now = Date.now()): number {
  return Math.max(0, activeMiniGame.endsAt - now)
}

export function getNextFreeDartRemaining(activeMiniGame: ActiveMiniGame, now = Date.now()): number {
  if (activeMiniGame.freeDarts >= 1 || activeMiniGame.completed) {
    return 0
  }

  return Math.max(0, activeMiniGame.lastFreeDartAt + FREE_DART_INTERVAL_MS - now)
}
