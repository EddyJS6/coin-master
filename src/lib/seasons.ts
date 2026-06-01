import type { GameReward, SeasonId, SeasonState } from '../types'

export const SEASON_DURATION_MS = 30 * 24 * 60 * 60 * 1000

export interface SeasonTier {
  tier: number
  points: number
  reward: GameReward
}

export interface SeasonDefinition {
  id: SeasonId
  name: string
  subtitle: string
  icon: string
  tone: string
  tiers: SeasonTier[]
}

const tierPoints = [
  5_000,
  12_000,
  25_000,
  45_000,
  75_000,
  120_000,
  185_000,
  275_000,
  400_000,
  575_000,
  820_000,
  1_150_000,
  1_580_000,
  2_150_000,
  2_900_000,
  3_850_000,
  5_050_000,
  6_550_000,
  8_400_000,
  10_750_000,
]

const relicRewards: GameReward[] = [
  { spins: 250 },
  { coinsPerVillageLevel: 80_000 },
  { cards: 6 },
  { randomChests: 2 },
  { artifactFragments: 18 },
  { spins: 700 },
  { chests: { rare: 2 } },
  { kingTokens: 1 },
  { guaranteedCards: { rare: 4 } },
  { artifactFragments: 35 },
  { randomChests: 5 },
  { coinsPerVillageLevel: 500_000 },
  { guaranteedCards: { epic: 2 } },
  { cardExchangeTokens: 1 },
  { artifactFragments: 60 },
  { chests: { epic: 2 } },
  { kingTokens: 2 },
  { guaranteedCards: { legendary: 1 } },
  { artifactFragments: 100 },
  { chests: { mythic: 1 }, spins: 3_000 },
]

const carnivalRewards: GameReward[] = [
  { coinsPerVillageLevel: 100_000 },
  { spins: 350 },
  { randomPotions: 3 },
  { cards: 8 },
  { artifactFragments: 15 },
  { chests: { rare: 3 } },
  { spins: 900 },
  { kingTokens: 1 },
  { randomChests: 4 },
  { artifactFragments: 40 },
  { guaranteedCards: { epic: 2 } },
  { coinsPerVillageLevel: 750_000 },
  { cardExchangeTokens: 1 },
  { chests: { epic: 2 } },
  { artifactFragments: 70 },
  { guaranteedCards: { legendary: 1 } },
  { kingTokens: 2 },
  { randomChests: 10 },
  { artifactFragments: 120 },
  { chests: { mythic: 1 }, kingTokens: 2 },
]

function createTiers(rewards: GameReward[]): SeasonTier[] {
  return rewards.map((reward, index) => ({
    tier: index + 1,
    points: tierPoints[index] ?? tierPoints[tierPoints.length - 1],
    reward,
  }))
}

export const seasonDefinitions: SeasonDefinition[] = [
  {
    id: 'ancient-relics',
    name: 'Saison des Reliques Anciennes',
    subtitle: 'Forge, coffres rares et fragments permanents.',
    icon: '\u{1f3fa}',
    tone: 'season-relics',
    tiers: createTiers(relicRewards),
  },
  {
    id: 'stellar-carnival',
    name: 'Saison du Carnaval Stellaire',
    subtitle: 'Tours, cartes et jackpots de progression.',
    icon: '\u2728',
    tone: 'season-stellar',
    tiers: createTiers(carnivalRewards),
  },
]

export function getSeasonDefinition(seasonId: SeasonId): SeasonDefinition {
  return seasonDefinitions.find((season) => season.id === seasonId) ?? seasonDefinitions[0]
}

function pickSeasonId(exclude?: SeasonId): SeasonId {
  const candidates = seasonDefinitions.filter((season) => season.id !== exclude)
  const pool = candidates.length > 0 ? candidates : seasonDefinitions

  return pool[Math.floor(Math.random() * pool.length)].id
}

export function createRandomSeason(now = Date.now(), exclude?: SeasonId): SeasonState {
  const seasonId = pickSeasonId(exclude)

  return {
    id: `${seasonId}-${now}`,
    seasonId,
    startedAt: now,
    endsAt: now + SEASON_DURATION_MS,
    points: 0,
    claimedTiers: [],
  }
}

export function syncSeason(season: SeasonState | undefined, now = Date.now()): SeasonState {
  if (!season?.seasonId || now >= season.endsAt) {
    return createRandomSeason(now, season?.seasonId)
  }

  return {
    ...season,
    points: Math.max(0, Math.floor(season.points ?? 0)),
    claimedTiers: [...new Set(season.claimedTiers ?? [])],
  }
}

export function getSeasonTimeLeftLabel(season: SeasonState, now = Date.now()): string {
  const remainingMs = Math.max(0, season.endsAt - now)
  const days = Math.floor(remainingMs / 86_400_000)
  const hours = Math.floor((remainingMs % 86_400_000) / 3_600_000)

  return `${days}j ${hours}h`
}
