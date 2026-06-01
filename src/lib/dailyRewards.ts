import type { DailyRewardState, GameReward } from '../types'
import { scaleCoinsByVillage } from './economy'

export const DAILY_REWARD_DAYS = 7

export function createInitialDailyRewardState(): DailyRewardState {
  return {
    day: 1,
    lastClaimDate: null,
  }
}

export function getDailyReward(day: number, villageLevel: number): GameReward {
  const safeDay = Math.max(1, Math.min(DAILY_REWARD_DAYS, day))
  const rewards: GameReward[] = [
    { coins: scaleCoinsByVillage(1_000, villageLevel), spins: 10 },
    { coins: scaleCoinsByVillage(2_000, villageLevel), spins: 20, cards: 1 },
    { coins: scaleCoinsByVillage(4_000, villageLevel), spins: 35, randomPotions: 1 },
    { coins: scaleCoinsByVillage(7_000, villageLevel), spins: 55, randomChests: 1 },
    { coins: scaleCoinsByVillage(11_000, villageLevel), spins: 80, cards: 2, randomPotions: 1 },
    { coins: scaleCoinsByVillage(17_000, villageLevel), spins: 120, randomChests: 2, cards: 3 },
    { coins: scaleCoinsByVillage(28_000, villageLevel), spins: 200, chests: { epic: 1 }, randomPotions: 3, cards: 5 },
  ]

  return rewards[safeDay - 1]
}

export function canClaimDailyReward(state: DailyRewardState, todayKey: string): boolean {
  return state.lastClaimDate !== todayKey
}

export function getNextDailyRewardState(state: DailyRewardState, todayKey: string): DailyRewardState {
  const nextDay = state.day >= DAILY_REWARD_DAYS ? 1 : state.day + 1

  return {
    day: nextDay,
    lastClaimDate: todayKey,
  }
}
