import type { CardRarity, ChestRarity, GameReward } from '../../types'
import { scaleCoinsPerVillageReward } from '../../lib/economy'
import GameIcon from './GameIcon'

type RewardIcon = Parameters<typeof GameIcon>[0]['variant']

interface RewardPill {
  icon: RewardIcon
  label: string
}

interface RewardPillsProps {
  reward: GameReward
  villageLevel?: number
}

const chestLabels: Record<ChestRarity, string> = {
  common: 'coffre simple',
  rare: 'coffre rare',
  epic: 'coffre épique',
  legendary: 'coffre légendaire',
  mythic: 'coffre mythique',
}

const cardRarityLabels: Record<CardRarity, string> = {
  common: 'commune',
  rare: 'rare',
  epic: 'épique',
  legendary: 'légendaire',
}

function plural(amount: number, singular: string, pluralLabel = `${singular}s`): string {
  return amount > 1 ? pluralLabel : singular
}

function formatNumber(value: number): string {
  return value.toLocaleString('fr-FR')
}

function getRewardPills(reward: GameReward, villageLevel?: number): RewardPill[] {
  const pills: RewardPill[] = []

  if (reward.coins) {
    pills.push({ icon: 'coin', label: `${formatNumber(reward.coins)} pièces` })
  }

  if (reward.coinsPerVillageLevel) {
    const coins = villageLevel
      ? scaleCoinsPerVillageReward(reward.coinsPerVillageLevel, villageLevel)
      : reward.coinsPerVillageLevel
    pills.push({ icon: 'coin', label: villageLevel ? `${formatNumber(coins)} pièces` : `${formatNumber(coins)} pièces x V` })
  }

  if (reward.spins) {
    pills.push({ icon: 'lightning', label: `${formatNumber(reward.spins)} tours` })
  }

  if (reward.shields) {
    pills.push({ icon: 'shield', label: `${formatNumber(reward.shields)} ${plural(reward.shields, 'bouclier')}` })
  }

  if (reward.kingTokens) {
    pills.push({ icon: 'kingToken', label: `${formatNumber(reward.kingTokens)} ${plural(reward.kingTokens, 'jeton Roi', 'jetons Roi')}` })
  }

  if (reward.cardExchangeTokens) {
    pills.push({
      icon: 'cardExchange',
      label: `${formatNumber(reward.cardExchangeTokens)} ${plural(
        reward.cardExchangeTokens,
        'échange carte',
        'échanges carte',
      )}`,
    })
  }

  if (reward.cards) {
    pills.push({ icon: 'card', label: `${formatNumber(reward.cards)} ${plural(reward.cards, 'carte')}` })
  }

  if (reward.guaranteedCards) {
    Object.entries(reward.guaranteedCards).forEach(([rarity, amount]) => {
      if (!amount) {
        return
      }

      pills.push({
        icon: 'card',
        label: `${formatNumber(amount)} ${plural(amount, 'carte')} ${cardRarityLabels[rarity as CardRarity]}`,
      })
    })
  }

  if (reward.simpleChests) {
    pills.push({
      icon: 'chest',
      label: `${formatNumber(reward.simpleChests)} ${plural(reward.simpleChests, 'coffre simple', 'coffres simples')}`,
    })
  }

  if (reward.chests) {
    Object.entries(reward.chests).forEach(([rarity, amount]) => {
      if (!amount) {
        return
      }

      pills.push({
        icon: 'chest',
        label: `${formatNumber(amount)} ${plural(amount, chestLabels[rarity as ChestRarity])}`,
      })
    })
  }

  if (reward.randomChests) {
    pills.push({
      icon: 'chest',
      label: `${formatNumber(reward.randomChests)} ${plural(
        reward.randomChests,
        'coffre aléatoire',
        'coffres aléatoires',
      )}`,
    })
  }

  if (reward.randomPotions) {
    pills.push({
      icon: 'potion',
      label: `${formatNumber(reward.randomPotions)} ${plural(
        reward.randomPotions,
        'potion aléatoire',
        'potions aléatoires',
      )}`,
    })
  }

  if (reward.artifactFragments) {
    pills.push({
      icon: 'artifact',
      label: `${formatNumber(reward.artifactFragments)} ${plural(
        reward.artifactFragments,
        'fragment',
        'fragments',
      )}`,
    })
  }

  return pills
}

export default function RewardPills({ reward, villageLevel }: RewardPillsProps) {
  const pills = getRewardPills(reward, villageLevel)

  if (pills.length === 0) {
    return null
  }

  return (
    <div className="reward-pill-list">
      {pills.map((pill, index) => (
        <span className="reward-pill" key={`${pill.icon}-${pill.label}-${index}`}>
          <GameIcon variant={pill.icon} size="sm" />
          <span>{pill.label}</span>
        </span>
      ))}
    </div>
  )
}
