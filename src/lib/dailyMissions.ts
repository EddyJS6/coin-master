import type { DailyMission, DailyMissionType, GameReward, RewardKind } from '../types'

export const SAVED_DAILY_MISSIONS_DATE_KEY = 'savedDailyMissionsDate'
export const SAVED_WEEKLY_MISSIONS_KEY = 'savedWeeklyMissionsWeek'

interface MissionTemplate {
  id: string
  type: DailyMissionType
  label: string
  dailyTarget: number
  weeklyTarget: number
}

const missionTemplates: MissionTemplate[] = [
  { id: 'spins-standard', type: 'spins', label: 'Faire des tours', dailyTarget: 250, weeklyTarget: 5_000 },
  { id: 'coins-standard', type: 'coins', label: 'Gagner des pieces', dailyTarget: 250_000, weeklyTarget: 15_000_000 },
  { id: 'building-upgrades-standard', type: 'building-upgrades', label: 'Ameliorer des batiments', dailyTarget: 8, weeklyTarget: 80 },
  { id: 'cards-standard', type: 'cards', label: 'Obtenir des cartes', dailyTarget: 15, weeklyTarget: 250 },
  { id: 'raids-standard', type: 'raids', label: 'Faire des raids', dailyTarget: 3, weeklyTarget: 35 },
  { id: 'attacks-standard', type: 'attacks', label: 'Faire des attaques', dailyTarget: 3, weeklyTarget: 35 },
  { id: 'village-complete-standard', type: 'village-complete', label: 'Terminer des villages', dailyTarget: 1, weeklyTarget: 8 },
  { id: 'chests-standard', type: 'chests', label: 'Ouvrir des coffres', dailyTarget: 5, weeklyTarget: 70 },
  { id: 'potions-standard', type: 'potions', label: 'Utiliser des potions', dailyTarget: 2, weeklyTarget: 20 },
  { id: 'shields-standard', type: 'shields', label: 'Gagner des boucliers', dailyTarget: 2, weeklyTarget: 25 },
  { id: 'bombs-standard', type: 'bombs', label: 'Declencher des bombes', dailyTarget: 2, weeklyTarget: 25 },
  { id: 'tree-harvests-standard', type: 'tree-harvests', label: 'Recolter l arbre royal', dailyTarget: 2, weeklyTarget: 18 },
  { id: 'boss-defeats-standard', type: 'boss-defeats', label: 'Vaincre des boss', dailyTarget: 1, weeklyTarget: 6 },
  { id: 'wheel-spins-standard', type: 'wheel-spins', label: 'Tourner la roue royale', dailyTarget: 1, weeklyTarget: 12 },
  { id: 'king-wheel-spins-standard', type: 'king-wheel-spins', label: 'Tourner la Roue du Roi', dailyTarget: 1, weeklyTarget: 4 },
  { id: 'spins-marathon', type: 'spins', label: 'Tenir un marathon de tours', dailyTarget: 900, weeklyTarget: 18_000 },
  { id: 'coins-treasury', type: 'coins', label: 'Remplir la tresorerie', dailyTarget: 2_500_000, weeklyTarget: 120_000_000 },
  { id: 'building-upgrades-architect', type: 'building-upgrades', label: 'Mener un grand chantier', dailyTarget: 18, weeklyTarget: 160 },
  { id: 'cards-collector', type: 'cards', label: 'Remplir les albums', dailyTarget: 45, weeklyTarget: 600 },
  { id: 'chests-treasure-run', type: 'chests', label: 'Percer des coffres rares', dailyTarget: 12, weeklyTarget: 140 },
  { id: 'attacks-campaign', type: 'attacks', label: 'Lancer une campagne d attaques', dailyTarget: 7, weeklyTarget: 75 },
  { id: 'raids-expedition', type: 'raids', label: 'Partir en expedition de raids', dailyTarget: 7, weeklyTarget: 75 },
  { id: 'potions-alchemy', type: 'potions', label: 'Preparer une session alchimique', dailyTarget: 5, weeklyTarget: 45 },
  { id: 'tree-harvests-grove', type: 'tree-harvests', label: 'Recolter le bosquet royal', dailyTarget: 4, weeklyTarget: 32 },
  { id: 'boss-defeats-hunt', type: 'boss-defeats', label: 'Chasser les grands boss', dailyTarget: 2, weeklyTarget: 12 },
]

const dailyRewards: Array<{ type: RewardKind; amount: number }> = [
  { type: 'spins', amount: 120 },
  { type: 'coins', amount: 125_000 },
  { type: 'shield', amount: 1 },
  { type: 'card', amount: 4 },
  { type: 'simpleChest', amount: 2 },
  { type: 'randomPotion', amount: 2 },
  { type: 'randomChest', amount: 1 },
  { type: 'artifactFragments', amount: 8 },
  { type: 'kingToken', amount: 1 },
]

const weeklyRewards: Array<{ type: RewardKind; amount: number }> = [
  { type: 'spins', amount: 1_500 },
  { type: 'coins', amount: 2_500_000 },
  { type: 'card', amount: 25 },
  { type: 'randomChest', amount: 8 },
  { type: 'randomPotion', amount: 5 },
  { type: 'artifactFragments', amount: 45 },
  { type: 'kingToken', amount: 2 },
  { type: 'cardExchangeToken', amount: 1 },
]

function shuffle<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5)
}

export function getLocalDateKey(now = Date.now()): string {
  const date = new Date(now)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getLocalWeekKey(now = Date.now()): string {
  const date = new Date(now)
  const firstDay = new Date(date.getFullYear(), 0, 1)
  const dayOffset = Math.floor((date.getTime() - firstDay.getTime()) / 86_400_000)
  const week = Math.floor((dayOffset + firstDay.getDay()) / 7) + 1

  return `${date.getFullYear()}-W${String(week).padStart(2, '0')}`
}

export function getMsUntilNextLocalDay(now = Date.now()): number {
  const current = new Date(now)
  const nextDay = new Date(current)
  nextDay.setHours(24, 0, 0, 0)
  return nextDay.getTime() - now
}

function createMissions(now: number, scope: 'daily' | 'weekly'): DailyMission[] {
  const key = scope === 'daily' ? getLocalDateKey(now) : getLocalWeekKey(now)
  const rewards = shuffle(scope === 'daily' ? dailyRewards : weeklyRewards)

  return shuffle(missionTemplates)
    .slice(0, 3)
    .map((template, index) => ({
      id: `${scope}-${key}-${template.id}`,
      label: template.label,
      type: template.type,
      target: scope === 'daily' ? template.dailyTarget : template.weeklyTarget,
      progress: 0,
      reward: rewards[index % rewards.length],
      completed: false,
      claimed: false,
    }))
}

export function generateDailyMissions(now = Date.now()): DailyMission[] {
  return createMissions(now, 'daily')
}

export function generateWeeklyMissions(now = Date.now()): DailyMission[] {
  return createMissions(now, 'weekly')
}

export function syncDailyMissions(
  missions: DailyMission[] | undefined,
  savedDailyMissionsDate: string | undefined,
  now = Date.now(),
): { missions: DailyMission[]; savedDailyMissionsDate: string; didReset: boolean } {
  const today = getLocalDateKey(now)
  const localStorageDate = globalThis.localStorage.getItem(SAVED_DAILY_MISSIONS_DATE_KEY)
  const currentSavedDate = savedDailyMissionsDate || localStorageDate

  if (!missions?.length || currentSavedDate !== today || missions.some((mission) => mission.type === 'shield-used')) {
    globalThis.localStorage.setItem(SAVED_DAILY_MISSIONS_DATE_KEY, today)
    return {
      missions: generateDailyMissions(now),
      savedDailyMissionsDate: today,
      didReset: true,
    }
  }

  globalThis.localStorage.setItem(SAVED_DAILY_MISSIONS_DATE_KEY, today)
  return { missions, savedDailyMissionsDate: today, didReset: false }
}

export function syncWeeklyMissions(
  missions: DailyMission[] | undefined,
  savedWeeklyMissionsWeek: string | undefined,
  now = Date.now(),
): { missions: DailyMission[]; savedWeeklyMissionsWeek: string; didReset: boolean } {
  const week = getLocalWeekKey(now)
  const localStorageWeek = globalThis.localStorage.getItem(SAVED_WEEKLY_MISSIONS_KEY)
  const currentSavedWeek = savedWeeklyMissionsWeek || localStorageWeek

  if (!missions?.length || currentSavedWeek !== week) {
    globalThis.localStorage.setItem(SAVED_WEEKLY_MISSIONS_KEY, week)
    return {
      missions: generateWeeklyMissions(now),
      savedWeeklyMissionsWeek: week,
      didReset: true,
    }
  }

  globalThis.localStorage.setItem(SAVED_WEEKLY_MISSIONS_KEY, week)
  return { missions, savedWeeklyMissionsWeek: week, didReset: false }
}

export function updateDailyMissionProgress(
  missions: DailyMission[],
  progress: Partial<Record<DailyMissionType, number>>,
): DailyMission[] {
  return missions.map((mission) => {
    const increment = progress[mission.type] ?? 0

    if (mission.claimed || increment <= 0) {
      return mission
    }

    const nextProgress = Math.min(mission.target, mission.progress + increment)

    return {
      ...mission,
      progress: nextProgress,
      completed: nextProgress >= mission.target,
    }
  })
}

export const updateWeeklyMissionProgress = updateDailyMissionProgress

export function getMissionRewardLabel(reward: DailyMission['reward']): string {
  if (reward.type === 'spins') {
    return `+${reward.amount} tours`
  }

  if (reward.type === 'coins') {
    return `+${reward.amount.toLocaleString('fr-FR')} pieces`
  }

  if (reward.type === 'shield') {
    return `+${reward.amount} bouclier`
  }

  if (reward.type === 'card') {
    return `+${reward.amount} carte${reward.amount > 1 ? 's' : ''}`
  }

  if (reward.type === 'simpleChest') {
    return `+${reward.amount} coffre${reward.amount > 1 ? 's' : ''} simple${reward.amount > 1 ? 's' : ''}`
  }

  if (reward.type === 'randomChest') {
    return `+${reward.amount} coffre${reward.amount > 1 ? 's' : ''} aleatoire${reward.amount > 1 ? 's' : ''}`
  }

  if (reward.type === 'randomPotion') {
    return `+${reward.amount} potion${reward.amount > 1 ? 's' : ''} aleatoire${reward.amount > 1 ? 's' : ''}`
  }

  if (reward.type === 'kingToken') {
    return `+${reward.amount} jeton${reward.amount > 1 ? 's' : ''} du Roi`
  }

  if (reward.type === 'artifactFragments') {
    return `+${reward.amount} fragment${reward.amount > 1 ? 's' : ''} d'artefact`
  }

  return `+${reward.amount} jeton${reward.amount > 1 ? 's' : ''} d'echange`
}

export function missionRewardToGameReward(reward: DailyMission['reward']): GameReward {
  if (reward.type === 'spins') {
    return { spins: reward.amount }
  }

  if (reward.type === 'coins') {
    return { coins: reward.amount }
  }

  if (reward.type === 'shield') {
    return { shields: reward.amount }
  }

  if (reward.type === 'card') {
    return { cards: reward.amount }
  }

  if (reward.type === 'simpleChest') {
    return { simpleChests: reward.amount }
  }

  if (reward.type === 'randomChest') {
    return { randomChests: reward.amount }
  }

  if (reward.type === 'randomPotion') {
    return { randomPotions: reward.amount }
  }

  if (reward.type === 'kingToken') {
    return { kingTokens: reward.amount }
  }

  if (reward.type === 'artifactFragments') {
    return { artifactFragments: reward.amount }
  }

  return { cardExchangeTokens: reward.amount }
}
