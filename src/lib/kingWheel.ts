import type { GameReward, KingWheelPrizeId, KingWheelState } from '../types'
import { scaleCoinsByVillage } from './economy'

export const KING_WHEEL_MAX_LEVEL = 20
export const KING_TOKEN_SPIN_TARGET = 10_000

export interface KingWheelPrize {
  id: KingWheelPrizeId
  label: string
  shortLabel: string
  icon: string
  tone: string
  reward: GameReward
}

export function createInitialKingWheel(): KingWheelState {
  return {
    level: 1,
    claimedPrizeIds: [],
  }
}

function mergeRewards(rewards: GameReward[]): GameReward {
  return rewards.reduce<GameReward>(
    (total, reward) => ({
      coins: (total.coins ?? 0) + (reward.coins ?? 0),
      spins: (total.spins ?? 0) + (reward.spins ?? 0),
      randomChests: (total.randomChests ?? 0) + (reward.randomChests ?? 0),
      chests: {
        common: (total.chests?.common ?? 0) + (reward.chests?.common ?? 0),
        rare: (total.chests?.rare ?? 0) + (reward.chests?.rare ?? 0),
        epic: (total.chests?.epic ?? 0) + (reward.chests?.epic ?? 0),
        legendary: (total.chests?.legendary ?? 0) + (reward.chests?.legendary ?? 0),
        mythic: (total.chests?.mythic ?? 0) + (reward.chests?.mythic ?? 0),
      },
    }),
    {},
  )
}

function getCrownVaultReward(level: number): GameReward {
  return {
    chests: {
      common: level < 5 ? 2 : undefined,
      rare: 1 + Math.floor(level / 5),
      epic: level >= 6 ? 1 + Math.floor(level / 8) : undefined,
      legendary: level >= 12 ? 1 + Math.floor(level / 10) : undefined,
      mythic: level >= 18 ? 1 : undefined,
    },
  }
}

export function getKingWheelPrizes(level: number, villageLevel = 1): KingWheelPrize[] {
  const wheelLevel = Math.min(KING_WHEEL_MAX_LEVEL, Math.max(1, level || 1))
  const village = Math.max(1, villageLevel)
  const standardPrizes: KingWheelPrize[] = [
    {
      id: 'royal-coins',
      label: 'Tribut royal',
      shortLabel: 'Or royal',
      icon: '\u{1fa99}',
      tone: 'wheel-gold',
      reward: { coins: scaleCoinsByVillage(250_000 * wheelLevel, village) },
    },
    {
      id: 'king-treasury',
      label: 'Tresor du roi',
      shortLabel: 'Tresor',
      icon: '\u{1f4b0}',
      tone: 'wheel-amber',
      reward: { coins: scaleCoinsByVillage(750_000 * wheelLevel, village) },
    },
    {
      id: 'royal-spins',
      label: 'Ordre de tours',
      shortLabel: 'Tours',
      icon: '\u26a1',
      tone: 'wheel-sky',
      reward: { spins: 500 * wheelLevel },
    },
    {
      id: 'king-spins',
      label: 'Decret royal',
      shortLabel: 'Max tours',
      icon: '\u{1f300}',
      tone: 'wheel-blue',
      reward: { spins: 1_200 * wheelLevel },
    },
    {
      id: 'royal-chests',
      label: 'Caravane de coffres',
      shortLabel: 'Coffres',
      icon: '\u{1f381}',
      tone: 'wheel-coral',
      reward: { randomChests: 2 + Math.floor(wheelLevel / 2) },
    },
    {
      id: 'crown-vault',
      label: 'Caveau de couronne',
      shortLabel: 'Caveau',
      icon: '\u{1f451}',
      tone: 'wheel-violet',
      reward: getCrownVaultReward(wheelLevel),
    },
  ]
  const jackpotReward = mergeRewards(standardPrizes.map((prize) => prize.reward))

  return [
    ...standardPrizes,
    {
      id: 'jackpot',
      label: 'Jackpot du roi',
      shortLabel: 'Jackpot',
      icon: '\u{1f3c6}',
      tone: 'wheel-jackpot',
      reward: jackpotReward,
    },
  ]
}

export function getKingTokensForSpinProgress(
  currentProgress: number,
  spins: number,
): { progress: number; tokens: number } {
  const totalProgress = currentProgress + spins

  return {
    progress: totalProgress % KING_TOKEN_SPIN_TARGET,
    tokens: Math.floor(totalProgress / KING_TOKEN_SPIN_TARGET),
  }
}

export function spinKingWheel(
  wheel: KingWheelState,
  villageLevel = 1,
  now = Date.now(),
): { wheel: KingWheelState; prize: KingWheelPrize; reward: GameReward } {
  const level = Math.min(KING_WHEEL_MAX_LEVEL, Math.max(1, wheel.level || 1))
  const prizes = getKingWheelPrizes(level, villageLevel)
  const claimedPrizeIds = wheel.claimedPrizeIds ?? []
  const availablePrizes = prizes.filter((prize) => !claimedPrizeIds.includes(prize.id))
  const prizePool = availablePrizes.length > 0 ? availablePrizes : prizes
  const prize = prizePool[Math.floor(Math.random() * prizePool.length)]
  const jackpotHit = prize.id === 'jackpot'
  const nextLevel = jackpotHit ? (level >= KING_WHEEL_MAX_LEVEL ? 1 : level + 1) : level
  const nextClaimedIds = jackpotHit ? [] : [...new Set([...claimedPrizeIds, prize.id])]

  return {
    prize,
    reward: prize.reward,
    wheel: {
      level: nextLevel,
      claimedPrizeIds: nextClaimedIds,
      lastResult: {
        prizeId: prize.id,
        level,
        reward: prize.reward,
        createdAt: now,
      },
    },
  }
}
