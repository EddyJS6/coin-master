import { MAX_SHIELDS } from './gameLogic'
import type { CardCollection, CardRarity, ChestRarity, GameReward } from '../types'
import { scaleCoinsByVillage, scaleCoinsPerVillageReward } from './economy'

export function getRandomInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1))
}

export function rollDailyChestReward(villageLevel = 1): GameReward {
  const level = Math.max(1, villageLevel)
  const spinBonus = Math.floor(level / 10)
  const cardChance = Math.min(0.45, 0.25 + level * 0.002)

  return {
    coins: scaleCoinsByVillage(getRandomInt(700, 2800), level),
    spins: getRandomInt(5, 15) + spinBonus,
    cards: Math.random() < cardChance ? 1 : 0,
    randomChests: level >= 35 && Math.random() < 0.12 ? 1 : 0,
    shields: Math.random() < 0.2 ? 1 : 0,
    artifactFragments: Math.random() < 0.35 ? 1 : 0,
  }
}

export function rollSimpleChestReward(): GameReward {
  return {
    coins: getRandomInt(2000, 8000),
    cards: getRandomInt(1, 3),
    spins: Math.random() < 0.1 ? 10 : 0,
  }
}

const chestRewardLabels: Record<ChestRarity, string> = {
  common: 'coffre simple',
  rare: 'coffre rare',
  epic: 'coffre épique',
  legendary: 'coffre légendaire',
  mythic: 'coffre mythique',
}

const guaranteedCardLabels: Record<CardRarity, string> = {
  common: 'commune',
  rare: 'rare',
  epic: 'épique',
  legendary: 'légendaire',
}

export function getRewardLabel(reward: GameReward, villageLevel?: number): string {
  const parts: string[] = []

  if (reward.coins) {
    parts.push(`+${reward.coins.toLocaleString('fr-FR')} pièces`)
  }

  if (reward.coinsPerVillageLevel) {
    const coinAmount =
      typeof villageLevel === 'number'
        ? scaleCoinsPerVillageReward(reward.coinsPerVillageLevel, villageLevel)
        : reward.coinsPerVillageLevel
    const suffix = typeof villageLevel === 'number' ? '' : ' x V'
    parts.push(`+${coinAmount.toLocaleString('fr-FR')} pièces${suffix}`)
  }

  if (reward.spins) {
    parts.push(`+${reward.spins} tours`)
  }

  if (reward.shields) {
    parts.push(`+${reward.shields} bouclier`)
  }

  if (reward.kingTokens) {
    parts.push(`+${reward.kingTokens} jeton${reward.kingTokens > 1 ? 's' : ''} du roi`)
  }

  if (reward.cardExchangeTokens) {
    parts.push(`+${reward.cardExchangeTokens} jeton${reward.cardExchangeTokens > 1 ? 's' : ''} d'échange`)
  }

  if (reward.artifactFragments) {
    parts.push(
      `+${reward.artifactFragments} fragment${reward.artifactFragments > 1 ? 's' : ''} d'artefact`,
    )
  }

  if (reward.cards) {
    parts.push(`+${reward.cards} carte${reward.cards > 1 ? 's' : ''}`)
  }

  if (reward.guaranteedCards) {
    Object.entries(reward.guaranteedCards).forEach(([rarity, amount]) => {
      if (!amount) {
        return
      }

      const label = guaranteedCardLabels[rarity as CardRarity]
      parts.push(
        `+${amount} carte${amount > 1 ? 's' : ''} ${label}${amount > 1 ? 's' : ''} garantie${amount > 1 ? 's' : ''}`,
      )
    })
  }

  if (reward.simpleChests) {
    parts.push(`+${reward.simpleChests} coffre simple`)
  }

  if (reward.chests) {
    Object.entries(reward.chests).forEach(([rarity, amount]) => {
      if (!amount) {
        return
      }

      parts.push(`+${amount} ${chestRewardLabels[rarity as ChestRarity]}${amount > 1 ? 's' : ''}`)
    })
  }

  if (reward.randomChests) {
    parts.push(
      `+${reward.randomChests} coffre${reward.randomChests > 1 ? 's' : ''} aléatoire${
        reward.randomChests > 1 ? 's' : ''
      }`,
    )
  }

  if (reward.randomPotions) {
    const potionAmount = Math.min(5, reward.randomPotions)
    parts.push(
      `+${potionAmount} potion${potionAmount > 1 ? 's' : ''} aléatoire${
        potionAmount > 1 ? 's' : ''
      }`,
    )
  }

  return parts.join(', ')
}

export function canGainShield(shields: number, reward: GameReward): boolean {
  return Boolean(reward.shields && shields < MAX_SHIELDS)
}

export function countOwnedCards(cards: CardCollection): number {
  return Object.values(cards).reduce((total, quantity) => total + quantity, 0)
}
