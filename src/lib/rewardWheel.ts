import type { GameReward, RewardWheelPrizeId, RewardWheelState } from '../types'
import { scaleCoinsByVillage } from './economy'

export const REWARD_WHEEL_COOLDOWN_MS = 60 * 60 * 1000
export const REWARD_WHEEL_MAX_LEVEL = 20

export interface RewardWheelPrize {
  id: RewardWheelPrizeId
  label: string
  shortLabel: string
  icon: string
  tone: string
  reward: GameReward
}

export function createInitialRewardWheel(): RewardWheelState {
  return {
    level: 1,
    claimedPrizeIds: [],
    lastSpinAt: null,
  }
}

export function getRewardWheelPrizes(level: number, villageLevel = 1): RewardWheelPrize[] {
  const village = Math.max(1, villageLevel)

  return [
    {
      id: 'small-coins',
      label: 'Petit gain or',
      shortLabel: 'Or',
      icon: '\u{1fa99}',
      tone: 'wheel-gold',
      reward: { coins: scaleCoinsByVillage(12_000 * level, village) },
    },
    {
      id: 'big-coins',
      label: 'Gros gain or',
      shortLabel: 'Gros or',
      icon: '\u{1f4b0}',
      tone: 'wheel-amber',
      reward: { coins: scaleCoinsByVillage(25_000 * level, village) },
    },
    {
      id: 'small-spins',
      label: 'Petits tours',
      shortLabel: 'Tours',
      icon: '\u26a1',
      tone: 'wheel-sky',
      reward: { spins: 50 * level },
    },
    {
      id: 'big-spins',
      label: 'Gros tours',
      shortLabel: 'Max tours',
      icon: '\u{1f300}',
      tone: 'wheel-blue',
      reward: { spins: 100 * level },
    },
    {
      id: 'potions',
      label: 'Potions',
      shortLabel: 'Potions',
      icon: '\u{1f9ea}',
      tone: 'wheel-violet',
      reward: { randomPotions: level },
    },
    {
      id: 'chests',
      label: 'Coffres',
      shortLabel: 'Coffres',
      icon: '\u{1f381}',
      tone: 'wheel-coral',
      reward: { randomChests: level },
    },
    {
      id: 'cards',
      label: 'Cartes',
      shortLabel: 'Cartes',
      icon: '\u{1f3b4}',
      tone: 'wheel-emerald',
      reward: { cards: level },
    },
    {
      id: 'jackpot',
      label: 'Jackpot',
      shortLabel: 'Jackpot',
      icon: '\u{1f3c6}',
      tone: 'wheel-jackpot',
      reward: {
        coins: scaleCoinsByVillage(40_000 * level, village),
        spins: 150 * level,
        randomPotions: level,
        randomChests: level,
        cards: level,
      },
    },
  ]
}

export function getRewardWheelRemainingMs(wheel: RewardWheelState, now = Date.now()): number {
  if (wheel.lastSpinAt === null) {
    return 0
  }

  return Math.max(0, wheel.lastSpinAt + REWARD_WHEEL_COOLDOWN_MS - now)
}

export function canSpinRewardWheel(wheel: RewardWheelState, now = Date.now()): boolean {
  return getRewardWheelRemainingMs(wheel, now) <= 0
}

export function spinRewardWheel(
  wheel: RewardWheelState,
  villageLevel = 1,
  now = Date.now(),
): { wheel: RewardWheelState; prize: RewardWheelPrize; reward: GameReward } {
  const level = Math.min(REWARD_WHEEL_MAX_LEVEL, Math.max(1, wheel.level || 1))
  const prizes = getRewardWheelPrizes(level, villageLevel)
  const claimedPrizeIds = wheel.claimedPrizeIds ?? []
  const availablePrizes = prizes.filter((prize) => !claimedPrizeIds.includes(prize.id))
  const prizePool = availablePrizes.length > 0 ? availablePrizes : prizes
  const prize = prizePool[Math.floor(Math.random() * prizePool.length)]
  const nextClaimedPrizeIds = [...new Set([...claimedPrizeIds, prize.id])]
  const levelComplete = nextClaimedPrizeIds.length >= prizes.length
  const nextLevel = levelComplete ? (level >= REWARD_WHEEL_MAX_LEVEL ? 1 : level + 1) : level
  const nextClaimedIds = levelComplete ? [] : nextClaimedPrizeIds

  return {
    prize,
    reward: prize.reward,
    wheel: {
      level: nextLevel,
      claimedPrizeIds: nextClaimedIds,
      lastSpinAt: now,
      lastResult: {
        prizeId: prize.id,
        level,
        reward: prize.reward,
        createdAt: now,
      },
    },
  }
}
