import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  addAchievementProgress,
  createInitialAchievementStats,
  getAchievementById,
  getAchievements,
} from '../lib/achievements'
import {
  CARD_EXCHANGE_DUST_TARGET,
  KING_TOKEN_DUST_TARGET,
  LEGENDARY_PITY_TARGET,
  getAlbumRewardMultiplier,
  getCardDefinition,
  getRandomMissingCardId,
  getRandomCardIdByRarity,
  isAlbumCompleted,
  rollCardRarity,
  starDustByRarity,
} from '../lib/cards'
import {
  addArtifactLevel,
  addRandomArtifactFragments,
  applyArtifactNpcReward,
  createInitialArtifactFragments,
  createInitialArtifacts,
  getArtifactForgeCost,
  getArtifactDefinition,
  getArtifactBombMitigationChance,
  getArtifactBossDamageMultiplier,
  getArtifactBuildingCostMultiplier,
  getArtifactCoinMultiplier,
  getArtifactEventBonusReward,
  getArtifactKingTokenProgressBonus,
  getArtifactMachineEventPointMultiplier,
  getArtifactNewCardChance,
  getArtifactShieldSaveChance,
  getArtifactSpinRegenMultiplier,
  getArtifactStarDustMultiplier,
  getArtifactTreeRewardMultiplier,
  normalizeArtifacts,
  normalizeArtifactFragments,
  rollArtifactChestBonus,
  rollArtifactChestRarity,
  rollArtifactDrop,
} from '../lib/artifacts'
import {
  createInitialBossHp,
  getBossCurrentHp,
  getBossDefeatReward,
  getBossForVillage,
  getBossSlotDamage,
  isBossDefeated,
} from '../lib/bosses'
import {
  CHEST_RARITIES,
  createInitialChestInventory,
  getChestCost,
  getRandomChestRarity,
  rollChestReward,
} from '../lib/chests'
import {
  addChapterQuestProgress,
  createInitialChapterQuestState,
  getChapterQuestDefinitions,
  getChapterProgressIncrement,
  getChapterQuestDefinition,
  getClaimableChapterQuestDefinitions,
  isChapterQuestComplete,
  normalizeChapterQuestState,
} from '../lib/chapterQuests'
import {
  BUILDING_MAX_LEVEL,
  INITIAL_SPINS,
  MAX_SHIELDS,
 MAX_SPINS,
  SPIN_REGEN_INTERVAL_MS,
  buildings,
  canAdvanceVillage,
  createInitialBuildings,
  createInitialCards,
  getBuildingCost,
  MACHINE_MULTIPLIER,
  MACHINE_MULTIPLIERS,
  resolveReward,
  rollSlotSymbols,
} from '../lib/gameLogic'
import {
  SAVED_DAILY_MISSIONS_DATE_KEY,
  SAVED_WEEKLY_MISSIONS_KEY,
  generateDailyMissions,
  generateWeeklyMissions,
  getLocalDateKey,
  getLocalWeekKey,
  missionRewardToGameReward,
  syncDailyMissions,
  syncWeeklyMissions,
  updateDailyMissionProgress,
  updateWeeklyMissionProgress,
} from '../lib/dailyMissions'
import {
  canClaimDailyReward,
  createInitialDailyRewardState,
  getDailyReward,
  getNextDailyRewardState,
} from '../lib/dailyRewards'
import { scaleCoinsByVillage } from '../lib/economy'
import {
  applyFlashChestBonus,
  applyFlashRewardEffects,
  getFlashBuildingCostMultiplier,
  getFlashRoyalTreeSpeedMultiplier,
  getFlashSpinRegenInterval,
  syncActiveFlashEvent,
} from '../lib/flashEvents'
import {
  getEventDefinition,
  getBossHunterDamagePoints,
  getEventPointsForSpin,
  getVillageBuilderCompletePoints,
  getVillageBuilderUpgradePoints,
 syncActiveEvent,
} from '../lib/events'
import {
  getClaimedMachineEventLevels,
  getMachineEventDefinition,
  getMachineEventPointsForSymbols,
  getMachineEventSlotSymbol,
  isMachineEventMilestoneClaimed,
  resolveVillageScaledReward,
  syncActiveMachineEvent,
} from '../lib/machineEvents'
import {
  FREE_DART_INTERVAL_MS,
  HAPPY_BALLOONS_MAX_LEVEL,
  GEM_MINE_MAX_LEVEL,
  createMiniGameLevel,
  createRandomMiniGame,
  getDartsForSpinProgress,
  syncActiveMiniGame,
} from '../lib/minigames'
import {
  POTION_DURATION_MS,
  createInitialActivePotions,
  createInitialPotionInventory,
  createInitialPotionPurchaseCounts,
  getActivePotionEffects,
  getDiscountedBuildingCost,
  getPotionCost,
  getPotionDefinition,
} from '../lib/potions'
import {
  PRESTIGE_MIN_VILLAGE_LEVEL,
  createInitialPrestigeState,
  getPrestigeBuildingCostMultiplier,
  getPrestigeCoinMultiplier,
  getPrestigeEventRewardMultiplier,
  getPrestigePointsForVillage,
  getPrestigeSpinRegenInterval,
  getPrestigeTalentCost,
  getPrestigeTalentDefinition,
  getPrestigeTreeRewardMultiplier,
  normalizePrestigeState,
  prestigeMajorMilestones,
  rollPrestigeChestRarity,
  scaleCoinReward,
  scaleReward,
} from '../lib/prestige'
import {
  createInitialRewardWheel,
  canSpinRewardWheel,
  spinRewardWheel as rollRewardWheel,
} from '../lib/rewardWheel'
import {
  KING_TOKEN_SPIN_TARGET,
  KING_WHEEL_MAX_LEVEL,
  createInitialKingWheel,
  getKingTokensForSpinProgress,
  spinKingWheel as rollKingWheel,
} from '../lib/kingWheel'
import {
  createInitialRoyalTree,
  getRoyalTreeUpgradeCost,
  rollRoyalTreeReward,
} from '../lib/royalTree'
import { getRewardLabel, rollDailyChestReward } from '../lib/rewards'
import { createRandomSeason, getSeasonDefinition, syncSeason } from '../lib/seasons'
import type {
  ActiveEvent,
  ActiveMachineEvent,
  ActiveMiniGame,
  ActivePotions,
  ActiveFlashEvent,
  AchievementStats,
  AlbumId,
  ArtifactId,
  ArtifactFragments,
  ArtifactState,
  BossHpById,
  BossId,
  BombEffect,
  BuildingId,
  BuildingLevels,
  CardCollection,
  CardId,
  CardRarity,
  ChapterQuestState,
  ChestInventory,
  ChestRarity,
  DailyMission,
  DailyMissionType,
  DailyRewardState,
  FeedbackEvent,
  FeedbackKind,
  GameReward,
  MachineMultiplier,
  PotionId,
  PotionInventory,
  PotionPurchaseCounts,
  PrestigeState,
  PrestigeTalentId,
  KingWheelState,
  RewardWheelState,
  RoyalTreeState,
  SeasonState,
  SpinResult,
} from '../types'

interface GameData {
  coins: number
  spins: number
  maxSpins: number
  shields: number
  villageLevel: number
  buildingLevels: BuildingLevels
  cards: CardCollection
  lastSpinRegenAt: number
  lastResult: SpinResult | null
  statusMessage: string
  dailyMissions: DailyMission[]
  savedDailyMissionsDate: string
  weeklyMissions: DailyMission[]
  savedWeeklyMissionsWeek: string
  lastDailyChestClaimAt: number | null
  dailyReward: DailyRewardState
  activeEvent: ActiveEvent
  activeMachineEvent: ActiveMachineEvent | null
  activeMiniGame: ActiveMiniGame | null
  activeFlashEvent: ActiveFlashEvent
  rewardWheel: RewardWheelState
  kingWheel: KingWheelState
  kingTokens: number
  kingTokenSpinProgress: number
  royalTree: RoyalTreeState
  prestige: PrestigeState
  artifacts: ArtifactState
  artifactFragments: ArtifactFragments
  activeSeason: SeasonState
  chapterQuests: ChapterQuestState
  simpleChests: number
  chests: ChestInventory
  starDust: number
  kingTokenDustProgress: number
  legendaryPityProgress: number
  cardExchangeTokens: number
  lastFeedback: FeedbackEvent
  musicEnabled: boolean
  soundEnabled: boolean
  machineMultiplier: MachineMultiplier
  potions: PotionInventory
  activePotions: ActivePotions
  potionPurchaseCounts: PotionPurchaseCounts
  claimedAlbumRewards: AlbumId[]
  bossHp: BossHpById
  defeatedBosses: BossId[]
  achievementStats: AchievementStats
  claimedAchievements: string[]
}

interface GameActions {
  syncSpinRegen: (now?: number) => void
  spin: () => void
  upgradeBuilding: (buildingId: BuildingId) => void
  advanceVillage: () => void
  claimDailyMission: (missionId: string) => void
  claimWeeklyMission: (missionId: string) => void
  claimDailyChest: () => void
  claimDailyReward: () => void
  claimEventMilestone: (points: number) => void
  claimMachineEventMilestone: (points: number) => void
  popMiniGameBalloon: (balloonId: string) => void
  spinRewardWheel: () => void
  spinKingWheel: () => void
  claimRoyalTreeReward: () => void
  upgradeRoyalTree: () => void
  performPrestige: () => void
  buyPrestigeTalent: (talentId: PrestigeTalentId) => void
  forgeArtifact: (artifactId: ArtifactId) => void
  claimPrestigeMajorMilestone: (level: number) => void
  claimSeasonTier: (tier: number) => void
  claimChapterQuestReward: (chapterId?: string) => void
  openSimpleChest: () => void
  openChest: (rarity: ChestRarity) => void
  openAllChests: () => void
  buyChest: (rarity: ChestRarity) => void
  toggleMusic: () => void
  toggleSound: () => void
  setMachineMultiplier: (multiplier: MachineMultiplier) => void
  buyPotion: (potionId: PotionId) => void
  usePotion: (potionId: PotionId) => void
  exchangeCard: (cardId: CardId) => void
  claimAlbumReward: (albumId: AlbumId) => void
  claimAchievement: (achievementId: string) => void
  claimAllAchievements: () => void
  resetSave: () => void
}

export type GameStore = GameData & GameActions

function createFeedback(
  kind: FeedbackKind,
  title: string,
  message: string,
  rewards?: GameReward,
): FeedbackEvent {
  return {
    id: Date.now() + Math.floor(Math.random() * 1000),
    kind,
    title,
    message,
    rewards,
  }
}

function tryGrantArtifact(
  state: GameData,
  artifactId: ArtifactId,
  chance: number,
): { state: GameData; message: string } {
  const result = rollArtifactDrop(state.artifacts, artifactId, chance)

  if (!result.message) {
    return { state, message: '' }
  }

  return {
    state: {
      ...state,
      artifacts: result.artifacts,
    },
    message: result.message,
  }
}

function tryGrantArtifactFromAttempts(
  state: GameData,
  artifactId: ArtifactId,
  chance: number,
  attempts: number,
): { state: GameData; message: string } {
  if (attempts <= 0) {
    return { state, message: '' }
  }

  const combinedChance = 1 - Math.pow(1 - chance, attempts)
  return tryGrantArtifact(state, artifactId, combinedChance)
}

function grantArtifact(
  state: GameData,
  artifactId: ArtifactId,
): { state: GameData; message: string } {
  const result = addArtifactLevel(state.artifacts, artifactId)

  if (!result.gained) {
    return { state, message: '' }
  }

  return {
    state: {
      ...state,
      artifacts: result.artifacts,
    },
    message: ` Artefact obtenu : ${getArtifactDefinition(artifactId).name} niv. ${result.level}.`,
  }
}

function mergeRewards(rewards: GameReward[]): GameReward {
  return rewards.reduce<GameReward>(
    (total, reward) => ({
      coins: (total.coins ?? 0) + (reward.coins ?? 0),
      coinsPerVillageLevel: (total.coinsPerVillageLevel ?? 0) + (reward.coinsPerVillageLevel ?? 0),
      spins: (total.spins ?? 0) + (reward.spins ?? 0),
      shields: (total.shields ?? 0) + (reward.shields ?? 0),
      kingTokens: (total.kingTokens ?? 0) + (reward.kingTokens ?? 0),
      cardExchangeTokens: (total.cardExchangeTokens ?? 0) + (reward.cardExchangeTokens ?? 0),
      cards: (total.cards ?? 0) + (reward.cards ?? 0),
      simpleChests: (total.simpleChests ?? 0) + (reward.simpleChests ?? 0),
      randomChests: (total.randomChests ?? 0) + (reward.randomChests ?? 0),
      randomPotions: (total.randomPotions ?? 0) + (reward.randomPotions ?? 0),
      artifactFragments: (total.artifactFragments ?? 0) + (reward.artifactFragments ?? 0),
      guaranteedCards: {
        common: (total.guaranteedCards?.common ?? 0) + (reward.guaranteedCards?.common ?? 0),
        rare: (total.guaranteedCards?.rare ?? 0) + (reward.guaranteedCards?.rare ?? 0),
        epic: (total.guaranteedCards?.epic ?? 0) + (reward.guaranteedCards?.epic ?? 0),
        legendary: (total.guaranteedCards?.legendary ?? 0) + (reward.guaranteedCards?.legendary ?? 0),
      },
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

interface BombOutcome {
  state: GameData
  effect?: BombEffect
  feedbackKind?: FeedbackKind
  title?: string
  message?: string
}

function countSpinSymbols(symbols: SpinResult['symbols'], target: SpinResult['symbols'][number]): number {
  return symbols.filter((symbol) => symbol === target).length
}

function getMostAdvancedBuildingId(buildingLevels: BuildingLevels): BuildingId {
  return buildings.reduce<BuildingId>((bestId, building) => {
    const bestLevel = buildingLevels[bestId] ?? 0
    const level = buildingLevels[building.id] ?? 0

    return level > bestLevel ? building.id : bestId
  }, buildings[0].id)
}

function applyBombEffect(state: GameData, symbols: SpinResult['symbols']): BombOutcome {
  const bombCount = countSpinSymbols(symbols, 'bomb')

  if (bombCount < 2) {
    return { state }
  }

  if (state.shields > 0) {
    const shieldSaved = Math.random() < getArtifactShieldSaveChance(state.artifacts)

    return {
      state: {
        ...state,
        shields: shieldSaved ? state.shields : state.shields - 1,
      },
      effect: { kind: 'shielded' },
      feedbackKind: 'shield',
      title: 'Protégé !',
      message: shieldSaved
        ? 'Un bouclier absorbe l’explosion et reste intact.'
        : 'Un bouclier absorbe l’explosion et se brise.',
    }
  }

  if (bombCount >= 3) {
    if (Math.random() < getArtifactBombMitigationChance(state.artifacts)) {
      const buildingId = getMostAdvancedBuildingId(state.buildingLevels)
      const buildingName = buildings.find((building) => building.id === buildingId)?.name ?? 'Bâtiment'

      return {
        state: {
          ...state,
          buildingLevels: {
            ...state.buildingLevels,
            [buildingId]: 0,
          },
        },
        effect: { kind: 'single-building', buildingId },
        feedbackKind: 'bomb',
        title: 'Flamme protectrice !',
        message: `La triple bombe est contenue : ${buildingName} revient au niveau 0.`,
      }
    }

    return {
      state: {
        ...state,
        buildingLevels: createInitialBuildings(),
      },
      effect: { kind: 'village' },
      feedbackKind: 'bomb',
      title: 'Village détruit !',
      message: 'Triple bombe : tout le village est à reconstruire.',
    }
  }

  const buildingId = getMostAdvancedBuildingId(state.buildingLevels)
  const buildingName = buildings.find((building) => building.id === buildingId)?.name ?? 'Bâtiment'

  return {
    state: {
      ...state,
      buildingLevels: {
        ...state.buildingLevels,
        [buildingId]: 0,
      },
    },
    effect: { kind: 'single-building', buildingId },
    feedbackKind: 'bomb',
    title: 'Bâtiment détruit !',
    message: `Double bombe : ${buildingName} revient au niveau 0.`,
  }
}

function createInitialState(now = Date.now()): GameData {
  const savedDailyMissionsDate = getLocalDateKey(now)
  const savedWeeklyMissionsWeek = getLocalWeekKey(now)

  return {
    coins: 0,
    spins: INITIAL_SPINS,
    maxSpins: MAX_SPINS,
    shields: 0,
    villageLevel: 1,
    buildingLevels: createInitialBuildings(),
    cards: createInitialCards(),
    lastSpinRegenAt: now,
    lastResult: null,
    statusMessage: 'Bienvenue dans Spin Kingdom Solo.',
    dailyMissions: generateDailyMissions(now),
    savedDailyMissionsDate,
    weeklyMissions: generateWeeklyMissions(now),
    savedWeeklyMissionsWeek,
    lastDailyChestClaimAt: null,
    dailyReward: createInitialDailyRewardState(),
    activeEvent: syncActiveEvent(undefined, now),
    activeMachineEvent: syncActiveMachineEvent(undefined, now),
    activeMiniGame: createRandomMiniGame(now),
    activeFlashEvent: syncActiveFlashEvent(undefined, now),
    rewardWheel: createInitialRewardWheel(),
    kingWheel: createInitialKingWheel(),
    kingTokens: 1,
    kingTokenSpinProgress: 0,
    royalTree: createInitialRoyalTree(now),
    prestige: createInitialPrestigeState(),
    artifacts: createInitialArtifacts(),
    artifactFragments: createInitialArtifactFragments(),
    activeSeason: createRandomSeason(now),
    chapterQuests: createInitialChapterQuestState(),
    simpleChests: 0,
    chests: createInitialChestInventory(),
    starDust: 0,
    kingTokenDustProgress: 0,
    legendaryPityProgress: 0,
    cardExchangeTokens: 0,
    lastFeedback: createFeedback('reward', 'Bienvenue !', 'Lance les rouleaux et construis ton royaume trésor.'),
    musicEnabled: true,
    soundEnabled: true,
    machineMultiplier: MACHINE_MULTIPLIER,
    potions: createInitialPotionInventory(),
    activePotions: createInitialActivePotions(),
    potionPurchaseCounts: createInitialPotionPurchaseCounts(),
    claimedAlbumRewards: [],
    bossHp: createInitialBossHp(),
    defeatedBosses: [],
    achievementStats: createInitialAchievementStats(),
    claimedAchievements: [],
  }
}

function applySpinRegen(state: GameData, now: number): GameData {
  if (state.spins >= state.maxSpins) {
    return state
  }

  const elapsed = Math.max(0, now - state.lastSpinRegenAt)
  const regenInterval = getFlashSpinRegenInterval(
    getPrestigeSpinRegenInterval(state.prestige, SPIN_REGEN_INTERVAL_MS) *
      getArtifactSpinRegenMultiplier(state.artifacts),
    state.activeFlashEvent,
  )
  const gainedSpins = Math.floor(elapsed / regenInterval)

  if (gainedSpins <= 0) {
    return state
  }

  const spinsToAdd = Math.min(state.maxSpins - state.spins, gainedSpins)
  const reachesCap = state.spins + spinsToAdd >= state.maxSpins

  return {
    ...state,
    spins: state.spins + spinsToAdd,
    lastSpinRegenAt: reachesCap
      ? now
      : state.lastSpinRegenAt + gainedSpins * regenInterval,
  }
}

function shouldSyncGameSystems(state: GameData, now: number): boolean {
  const regenInterval = getFlashSpinRegenInterval(
    getPrestigeSpinRegenInterval(state.prestige, SPIN_REGEN_INTERVAL_MS) *
      getArtifactSpinRegenMultiplier(state.artifacts),
    state.activeFlashEvent,
  )

  if (state.spins < state.maxSpins && now - state.lastSpinRegenAt >= regenInterval) {
    return true
  }

  if (!state.activeEvent?.eventId || now >= state.activeEvent.endsAt) {
    return true
  }

  if (!state.activeFlashEvent?.eventId || now >= state.activeFlashEvent.endsAt) {
    return true
  }

  if (!state.activeSeason?.seasonId || now >= state.activeSeason.endsAt) {
    return true
  }

  if (state.activeMachineEvent && now >= state.activeMachineEvent.endsAt) {
    return true
  }

  if (state.activeMiniGame) {
    if (now >= state.activeMiniGame.endsAt) {
      return true
    }

    const miniGameMaxLevel = state.activeMiniGame.eventId === 'gem-mine' ? GEM_MINE_MAX_LEVEL : HAPPY_BALLOONS_MAX_LEVEL

    if (state.activeMiniGame.completed && state.activeMiniGame.level < miniGameMaxLevel) {
      return true
    }

    if (
      !state.activeMiniGame.completed &&
      state.activeMiniGame.freeDarts < 1 &&
      now - state.activeMiniGame.lastFreeDartAt >= FREE_DART_INTERVAL_MS
    ) {
      return true
    }
  }

  if (state.savedDailyMissionsDate !== getLocalDateKey(now)) {
    return true
  }

  if (state.savedWeeklyMissionsWeek !== getLocalWeekKey(now)) {
    return true
  }

  return Object.values(state.activePotions).some(
    (endsAt) => typeof endsAt === 'number' && endsAt <= now,
  )
}

function syncGameSystems(state: GameData, now: number): GameData {
  const spinSyncedState = applySpinRegen(state, now)
  const daily = syncDailyMissions(
    spinSyncedState.dailyMissions,
    spinSyncedState.savedDailyMissionsDate,
    now,
  )
  const weekly = syncWeeklyMissions(
    spinSyncedState.weeklyMissions,
    spinSyncedState.savedWeeklyMissionsWeek,
    now,
  )

  return {
    ...spinSyncedState,
    dailyMissions: daily.missions,
    savedDailyMissionsDate: daily.savedDailyMissionsDate,
    weeklyMissions: weekly.missions,
    savedWeeklyMissionsWeek: weekly.savedWeeklyMissionsWeek,
    activeEvent: syncActiveEvent(spinSyncedState.activeEvent, now),
    activeMachineEvent: syncActiveMachineEvent(spinSyncedState.activeMachineEvent, now),
    activeMiniGame: syncActiveMiniGame(spinSyncedState.activeMiniGame, now),
    activeFlashEvent: syncActiveFlashEvent(spinSyncedState.activeFlashEvent, now),
    rewardWheel: {
      ...createInitialRewardWheel(),
      ...spinSyncedState.rewardWheel,
      level: Math.max(1, Math.min(20, spinSyncedState.rewardWheel?.level ?? 1)),
      claimedPrizeIds: spinSyncedState.rewardWheel?.claimedPrizeIds ?? [],
    },
    kingWheel: {
      ...createInitialKingWheel(),
      ...spinSyncedState.kingWheel,
      level: Math.max(1, Math.min(KING_WHEEL_MAX_LEVEL, spinSyncedState.kingWheel?.level ?? 1)),
      claimedPrizeIds: spinSyncedState.kingWheel?.claimedPrizeIds ?? [],
    },
    kingTokens: Math.max(0, spinSyncedState.kingTokens ?? 1),
    kingTokenSpinProgress: Math.max(
      0,
      Math.min(KING_TOKEN_SPIN_TARGET - 1, spinSyncedState.kingTokenSpinProgress ?? 0),
    ),
    royalTree: {
      ...createInitialRoyalTree(now),
      ...spinSyncedState.royalTree,
      level: Math.max(1, Math.min(200, spinSyncedState.royalTree?.level ?? 1)),
      lastClaimAt: spinSyncedState.royalTree?.lastClaimAt ?? now,
    },
    prestige: normalizePrestigeState(spinSyncedState.prestige, spinSyncedState.villageLevel),
    artifacts: normalizeArtifacts(spinSyncedState.artifacts),
    artifactFragments: normalizeArtifactFragments(spinSyncedState.artifactFragments),
    activeSeason: syncSeason(spinSyncedState.activeSeason, now),
    chapterQuests: normalizeChapterQuestState(spinSyncedState.chapterQuests),
    kingTokenDustProgress: Math.max(
      0,
      Math.min(KING_TOKEN_DUST_TARGET - 1, spinSyncedState.kingTokenDustProgress ?? 0),
    ),
    legendaryPityProgress: Math.max(
      0,
      Math.min(LEGENDARY_PITY_TARGET, spinSyncedState.legendaryPityProgress ?? 0),
    ),
    activePotions: {
      ...spinSyncedState.activePotions,
      ...Object.fromEntries(
        Object.entries(spinSyncedState.activePotions).map(([potionId, endsAt]) => [
          potionId,
          typeof endsAt === 'number' && endsAt <= now ? null : endsAt,
        ]),
      ),
    } as ActivePotions,
  }
}

function addRandomCards(
  collection: CardCollection,
  amount: number,
  rarity?: CardRarity,
  artifacts: ArtifactState = createInitialArtifacts(),
  legendaryPityProgress = 0,
): { cards: CardCollection; gainedCards: number; starDustGained: number; legendaryPityProgress: number } {
  const nextCards = { ...collection }
  let gainedCards = 0
  let starDustGained = 0
  let nextLegendaryPityProgress = legendaryPityProgress

  for (let index = 0; index < amount; index += 1) {
    const rolledRarity = rarity ?? rollCardRarity()
    const forceMissingLegendary = rolledRarity === 'legendary' && nextLegendaryPityProgress >= LEGENDARY_PITY_TARGET
    const missingCardId =
      forceMissingLegendary || Math.random() < getArtifactNewCardChance(artifacts)
        ? getRandomMissingCardId(nextCards, rolledRarity)
        : null
    const cardId = missingCardId ?? getRandomCardIdByRarity(rolledRarity)
    const card = getCardDefinition(cardId)

    if ((nextCards[cardId] ?? 0) > 0) {
      starDustGained += card ? Math.ceil(starDustByRarity[card.rarity] * getArtifactStarDustMultiplier(artifacts)) : 0
      if (card?.rarity === 'legendary') {
        nextLegendaryPityProgress = Math.min(LEGENDARY_PITY_TARGET, nextLegendaryPityProgress + 1)
      }
    } else {
      nextCards[cardId] = 1
      gainedCards += 1
      if (card?.rarity === 'legendary') {
        nextLegendaryPityProgress = 0
      }
    }
  }

  return { cards: nextCards, gainedCards, starDustGained, legendaryPityProgress: nextLegendaryPityProgress }
}

function addRandomPotions(
  inventory: PotionInventory,
  amount: number,
): PotionInventory {
  const potionIds: PotionId[] = ['greed', 'warrior', 'recharge', 'architect']
  const nextInventory = { ...inventory }
  const cappedAmount = Math.min(5, Math.max(0, amount))

  for (let index = 0; index < cappedAmount; index += 1) {
    const potionId = potionIds[Math.floor(Math.random() * potionIds.length)]
    nextInventory[potionId] += 1
  }

  return nextInventory
}

function addRandomChests(
  chests: ChestInventory,
  amount: number,
  prestige: PrestigeState,
  artifacts: ArtifactState = createInitialArtifacts(),
): ChestInventory {
  const nextChests = { ...chests }

  for (let index = 0; index < amount; index += 1) {
    const rarity = rollArtifactChestRarity(rollPrestigeChestRarity(getRandomChestRarity(), prestige), artifacts)
    nextChests[rarity] += 1
  }

  return nextChests
}

function addRewardChests(chests: ChestInventory, rewardChests: GameReward['chests']): ChestInventory {
  if (!rewardChests) {
    return chests
  }

  return {
    common: chests.common + (rewardChests.common ?? 0),
    rare: chests.rare + (rewardChests.rare ?? 0),
    epic: chests.epic + (rewardChests.epic ?? 0),
    legendary: chests.legendary + (rewardChests.legendary ?? 0),
    mythic: chests.mythic + (rewardChests.mythic ?? 0),
  }
}

function getSeasonPointsForProgress(
  missionProgress: Partial<Record<DailyMissionType, number>>,
  achievementProgress: Partial<AchievementStats>,
): number {
  const spins = Math.floor((achievementProgress.spins ?? 0) / 100) + (missionProgress.spins ?? 0) * 2
  const coins = Math.floor((missionProgress.coins ?? 0) / 250_000)
  const cards = (missionProgress.cards ?? 0) * 6
  const chests = (missionProgress.chests ?? 0) * 25
  const attacks = (missionProgress.attacks ?? 0) * 30
  const raids = (missionProgress.raids ?? 0) * 30
  const upgrades = (missionProgress['building-upgrades'] ?? 0) * 18
  const villages = (missionProgress['village-complete'] ?? 0) * 350
  const potions = (missionProgress.potions ?? 0) * 20
  const shields = (missionProgress.shields ?? 0) * 12
  const bombs = (missionProgress.bombs ?? 0) * 24
  const trees = (missionProgress['tree-harvests'] ?? 0) * 35
  const bosses = (missionProgress['boss-defeats'] ?? 0) * 500
  const wheels = (missionProgress['wheel-spins'] ?? 0) * 45
  const kingWheels = (missionProgress['king-wheel-spins'] ?? 0) * 140

  return Math.max(
    0,
    spins +
      coins +
      cards +
      chests +
      attacks +
      raids +
      upgrades +
      villages +
      potions +
      shields +
      bombs +
      trees +
      bosses +
      wheels +
      kingWheels,
  )
}

function applyGameReward(
  state: GameData,
  reward: GameReward,
  extraMissionProgress: Partial<Record<DailyMissionType, number>> = {},
  extraAchievementProgress: Partial<AchievementStats> = {},
  chapterVillageLevel = state.villageLevel,
): GameData {
  const scaledReward = applyFlashRewardEffects(
    scaleCoinReward(reward, getPrestigeCoinMultiplier(state.prestige) * getArtifactCoinMultiplier(state.artifacts)),
    state.activeFlashEvent,
  )
  const coinsGained = scaledReward.coins ?? 0
  const spinsGained = scaledReward.spins ?? 0
  const shieldsGained = scaledReward.shields ?? 0
  const kingTokensGained = scaledReward.kingTokens ?? 0
  const cardExchangeTokensGained = scaledReward.cardExchangeTokens ?? 0
  const simpleChestsGained = scaledReward.simpleChests ?? 0
  const randomChestsGained = scaledReward.randomChests ?? 0
  const randomPotionsGained = Math.min(5, scaledReward.randomPotions ?? 0)
  const artifactFragmentsGained = scaledReward.artifactFragments ?? 0
  const artifactFragmentResult = addRandomArtifactFragments(state.artifactFragments, artifactFragmentsGained)
  const cardReward = scaledReward.cards ?? 0
  const cardsResult = addRandomCards(
    state.cards,
    cardReward,
    undefined,
    state.artifacts,
    state.legendaryPityProgress,
  )
  const guaranteedCardRewards = scaledReward.guaranteedCards ?? {}
  let guaranteedCardsResult = cardsResult

  ;(Object.entries(guaranteedCardRewards) as Array<[CardRarity, number]>).forEach(([rarity, amount]) => {
    if (!amount) {
      return
    }

    const rarityResult = addRandomCards(
      guaranteedCardsResult.cards,
      amount,
      rarity,
      state.artifacts,
      guaranteedCardsResult.legendaryPityProgress,
    )
    guaranteedCardsResult = {
      cards: rarityResult.cards,
      gainedCards: guaranteedCardsResult.gainedCards + rarityResult.gainedCards,
      starDustGained: guaranteedCardsResult.starDustGained + rarityResult.starDustGained,
      legendaryPityProgress: rarityResult.legendaryPityProgress,
    }
  })
  const totalCardReward =
    cardReward + Object.values(guaranteedCardRewards).reduce((total, amount) => total + (amount ?? 0), 0)
  let nextStarDust = state.starDust + guaranteedCardsResult.starDustGained
  let nextKingTokenDustProgress = state.kingTokenDustProgress + guaranteedCardsResult.starDustGained
  let cardExchangeTokensFromDust = 0
  let kingTokensFromDust = 0
  let nextChests = { ...state.chests }

  while (nextStarDust >= CARD_EXCHANGE_DUST_TARGET) {
    nextStarDust -= CARD_EXCHANGE_DUST_TARGET
    cardExchangeTokensFromDust += 1
  }

  while (nextKingTokenDustProgress >= KING_TOKEN_DUST_TARGET) {
    nextKingTokenDustProgress -= KING_TOKEN_DUST_TARGET
    kingTokensFromDust += 1
  }

  nextChests = addRandomChests(nextChests, randomChestsGained, state.prestige, state.artifacts)
  nextChests = addRewardChests(nextChests, scaledReward.chests)

  const nextShields = Math.min(MAX_SHIELDS, state.shields + shieldsGained)
  const actualShieldsGained = nextShields - state.shields

  const missionProgress: Partial<Record<DailyMissionType, number>> = {
    ...extraMissionProgress,
  }

  if (coinsGained > 0) {
    missionProgress.coins = (missionProgress.coins ?? 0) + coinsGained
  }

  if (totalCardReward > 0) {
    missionProgress.cards = (missionProgress.cards ?? 0) + totalCardReward
  }
  if (shieldsGained > 0) {
    missionProgress.shields = (missionProgress.shields ?? 0) + actualShieldsGained
  }
  const seasonPointsGained = getSeasonPointsForProgress(missionProgress, extraAchievementProgress)
  const chapterProgress = getChapterProgressIncrement(missionProgress, extraAchievementProgress)

  return {
    ...state,
    coins: state.coins + coinsGained,
    spins: state.spins + spinsGained,
    shields: nextShields,
    kingTokens: state.kingTokens + kingTokensGained + kingTokensFromDust,
    cardExchangeTokens: state.cardExchangeTokens + cardExchangeTokensGained + cardExchangeTokensFromDust,
    artifactFragments: artifactFragmentResult.fragments,
    activeSeason: {
      ...state.activeSeason,
      points: state.activeSeason.points + seasonPointsGained,
    },
    chapterQuests: addChapterQuestProgress(state.chapterQuests, chapterVillageLevel, chapterProgress),
    cards: guaranteedCardsResult.cards,
    starDust: nextStarDust,
    kingTokenDustProgress: nextKingTokenDustProgress,
    legendaryPityProgress: guaranteedCardsResult.legendaryPityProgress,
    chests: {
      ...nextChests,
      common: nextChests.common + simpleChestsGained,
    },
    potions: addRandomPotions(state.potions, randomPotionsGained),
    simpleChests: state.simpleChests,
    achievementStats: addAchievementProgress(state.achievementStats, {
      ...extraAchievementProgress,
      coins: (extraAchievementProgress.coins ?? 0) + coinsGained,
      cards: (extraAchievementProgress.cards ?? 0) + totalCardReward,
      shields: (extraAchievementProgress.shields ?? 0) + actualShieldsGained,
    }),
    dailyMissions: updateDailyMissionProgress(state.dailyMissions, missionProgress),
    weeklyMissions: updateWeeklyMissionProgress(state.weeklyMissions, missionProgress),
    statusMessage:
      actualShieldsGained < shieldsGained
         ? `${getRewardLabel(scaledReward)}. Maximum de boucliers atteint.`
        : state.statusMessage,
  }
}

interface BossDamageOutcome {
  state: GameData
  damage: number
  bossName?: string
  defeated: boolean
  reward?: GameReward
}

function applyBossDamage(state: GameData, damage: number): BossDamageOutcome {
  const boss = getBossForVillage(state.villageLevel)

  if (!boss || damage <= 0 || isBossDefeated(state.defeatedBosses, boss.id)) {
    return { state, damage: 0, defeated: false }
  }

  const currentHp = getBossCurrentHp(state.bossHp, boss)
  const nextHp = Math.max(0, currentHp - damage)
  let nextState: GameData = {
    ...state,
    bossHp: {
      ...state.bossHp,
      [boss.id]: nextHp,
    },
  }

  if (nextHp > 0) {
    return {
      state: nextState,
      damage,
      bossName: boss.name,
      defeated: false,
    }
  }

  const reward = getBossDefeatReward(state.villageLevel)
  nextState = applyGameReward(
    {
      ...nextState,
      defeatedBosses: [...nextState.defeatedBosses, boss.id],
    },
    reward,
    {
      'boss-defeats': 1,
    },
  )

  if (boss.villageLevel === 40) {
    nextState = tryGrantArtifact(nextState, 'lost-isles-compass', 0.45).state
  }

  if (boss.villageLevel === 50) {
    nextState = tryGrantArtifact(nextState, 'red-dragon-flame', 0.5).state
  }

  if (boss.villageLevel >= 90) {
    nextState = tryGrantArtifact(nextState, 'infinite-crystal-shard', 0.35).state
  }

  if (boss.villageLevel >= 65 && boss.villageLevel <= 85) {
    nextState = tryGrantArtifact(nextState, 'war-banner', 0.25).state
  }

  return {
    state: nextState,
    damage,
    bossName: boss.name,
    defeated: true,
    reward,
  }
}

function getMaxSpinsAfterVillageCompletion(completedVillageLevel: number): number {
  return MAX_SPINS + Math.floor(completedVillageLevel / 5) * 10
}

function isToday(timestamp: number | null, now = Date.now()): boolean {
  return timestamp !== null && getLocalDateKey(timestamp) === getLocalDateKey(now)
}

function isPartialGameData(value: unknown): value is Partial<GameData> {
  return typeof value === 'object' && value !== null
}

function mergePersistedState(persistedState: unknown, currentState: GameStore): GameStore {
  if (!isPartialGameData(persistedState)) {
    return currentState
  }

  const now = Date.now()
  const mergedData: GameData = {
    ...currentState,
    ...persistedState,
    maxSpins: persistedState.maxSpins ?? MAX_SPINS,
    buildingLevels: {
      ...currentState.buildingLevels,
      ...persistedState.buildingLevels,
    },
    cards: {
      ...currentState.cards,
      ...persistedState.cards,
    },
    dailyMissions: persistedState.dailyMissions ?? generateDailyMissions(now),
    savedDailyMissionsDate: persistedState.savedDailyMissionsDate ?? getLocalDateKey(now),
    weeklyMissions: persistedState.weeklyMissions ?? generateWeeklyMissions(now),
    savedWeeklyMissionsWeek: persistedState.savedWeeklyMissionsWeek ?? getLocalWeekKey(now),
    lastDailyChestClaimAt: persistedState.lastDailyChestClaimAt ?? null,
    dailyReward: {
      ...createInitialDailyRewardState(),
      ...persistedState.dailyReward,
      day: Math.max(1, Math.min(7, persistedState.dailyReward?.day ?? currentState.dailyReward.day)),
    },
    activeEvent: persistedState.activeEvent ?? syncActiveEvent(undefined, now),
    activeMachineEvent: syncActiveMachineEvent(persistedState.activeMachineEvent, now),
    activeMiniGame: syncActiveMiniGame(persistedState.activeMiniGame, now),
    activeFlashEvent: syncActiveFlashEvent(persistedState.activeFlashEvent, now),
    rewardWheel: {
      ...createInitialRewardWheel(),
      ...persistedState.rewardWheel,
      level: Math.max(1, Math.min(20, persistedState.rewardWheel?.level ?? currentState.rewardWheel.level)),
      claimedPrizeIds: persistedState.rewardWheel?.claimedPrizeIds ?? currentState.rewardWheel.claimedPrizeIds,
    },
    kingWheel: {
      ...createInitialKingWheel(),
      ...persistedState.kingWheel,
      level: Math.max(1, Math.min(KING_WHEEL_MAX_LEVEL, persistedState.kingWheel?.level ?? currentState.kingWheel.level)),
      claimedPrizeIds: persistedState.kingWheel?.claimedPrizeIds ?? currentState.kingWheel.claimedPrizeIds,
    },
    kingTokens: Math.max(0, persistedState.kingTokens ?? currentState.kingTokens),
    kingTokenSpinProgress: Math.max(
      0,
      Math.min(KING_TOKEN_SPIN_TARGET - 1, persistedState.kingTokenSpinProgress ?? currentState.kingTokenSpinProgress),
    ),
    royalTree: {
      ...createInitialRoyalTree(now),
      ...persistedState.royalTree,
      level: Math.max(1, Math.min(200, persistedState.royalTree?.level ?? currentState.royalTree.level)),
      lastClaimAt: persistedState.royalTree?.lastClaimAt ?? currentState.royalTree.lastClaimAt,
    },
    prestige: normalizePrestigeState(persistedState.prestige, persistedState.villageLevel ?? currentState.villageLevel),
    artifacts: normalizeArtifacts(persistedState.artifacts),
    artifactFragments: normalizeArtifactFragments(persistedState.artifactFragments),
    activeSeason: syncSeason(persistedState.activeSeason, now),
    chapterQuests: normalizeChapterQuestState(persistedState.chapterQuests),
    simpleChests: 0,
    chests: {
      ...currentState.chests,
      ...persistedState.chests,
      common: persistedState.chests?.common ?? persistedState.simpleChests ?? currentState.chests.common,
    },
    starDust: persistedState.starDust ?? 0,
    kingTokenDustProgress: Math.max(
      0,
      Math.min(KING_TOKEN_DUST_TARGET - 1, persistedState.kingTokenDustProgress ?? currentState.kingTokenDustProgress),
    ),
    legendaryPityProgress: Math.max(
      0,
      Math.min(LEGENDARY_PITY_TARGET, persistedState.legendaryPityProgress ?? currentState.legendaryPityProgress),
    ),
    cardExchangeTokens: persistedState.cardExchangeTokens ?? 0,
    lastFeedback:
      persistedState.lastFeedback ??
      createFeedback('reward', 'Bon retour !', 'Ton royaume est prêt pour de nouveaux tours.'),
    musicEnabled: persistedState.musicEnabled ?? true,
    soundEnabled: persistedState.soundEnabled ?? true,
    machineMultiplier:
      persistedState.machineMultiplier && MACHINE_MULTIPLIERS.includes(persistedState.machineMultiplier)
         ? persistedState.machineMultiplier
        : MACHINE_MULTIPLIER,
    potions: {
      ...currentState.potions,
      ...persistedState.potions,
    },
    activePotions: {
      ...currentState.activePotions,
      ...persistedState.activePotions,
    },
    potionPurchaseCounts: {
      ...currentState.potionPurchaseCounts,
      ...persistedState.potionPurchaseCounts,
    },
    claimedAlbumRewards: persistedState.claimedAlbumRewards ?? [],
    bossHp: {
      ...currentState.bossHp,
      ...persistedState.bossHp,
    },
    defeatedBosses: persistedState.defeatedBosses ?? [],
    achievementStats: {
      ...currentState.achievementStats,
      ...persistedState.achievementStats,
    },
    claimedAchievements: persistedState.claimedAchievements ?? [],
  }

  return {
    ...currentState,
    ...syncGameSystems(mergedData, now),
  }
}

export const useGameStore = create<GameStore>()(
  persist(
   (set, get) => ({
      ...createInitialState(),

      syncSpinRegen: (now = Date.now()) => {
        set((state) => (shouldSyncGameSystems(state, now) ? syncGameSystems(state, now) : state))
      },

      spin: () => {
        const now = Date.now()
        const syncedState = syncGameSystems(get(), now)
        const spinCost = syncedState.machineMultiplier

        if (syncedState.spins < spinCost) {
          set({
            ...syncedState,
            statusMessage: `Il faut ${spinCost} tours pour lancer en x${spinCost}.`,
            lastFeedback: createFeedback(
              'warning',
              'Tours insuffisants',
              'Choisis un multiplicateur plus bas ou attends la régénération.',
            ),
          })
          return
        }

        const wasAtCap = syncedState.spins >= syncedState.maxSpins
        const hasMachineEvent = syncedState.activeMachineEvent !== null
        const machineEventSymbol = syncedState.activeMachineEvent
          ? getMachineEventSlotSymbol(syncedState.activeMachineEvent.eventId)
          : 'wheat'
        const hasMiniGame = syncedState.activeMiniGame !== null && !syncedState.activeMiniGame.completed
        const activeBoss = getBossForVillage(syncedState.villageLevel)
        const hasActiveBoss = Boolean(activeBoss && !isBossDefeated(syncedState.defeatedBosses, activeBoss.id))
        const symbols = rollSlotSymbols(
          getActivePotionEffects(syncedState.activePotions, now),
          hasMachineEvent,
          hasActiveBoss,
          machineEventSymbol,
        )
        const reward = applyArtifactNpcReward(
          resolveReward(symbols, syncedState.machineMultiplier, syncedState.villageLevel),
          syncedState.artifacts,
        )
        const eventPoints = getEventPointsForSpin(reward, syncedState.activeEvent.eventId)
        const machineEventPoints = syncedState.activeMachineEvent
          ? getMachineEventPointsForSymbols(
              syncedState.activeMachineEvent.eventId,
              symbols,
              syncedState.machineMultiplier,
            )
          : { symbolCount: 0, points: 0 }
        const scaledMachineEventPoints = {
          ...machineEventPoints,
          points: Math.round(machineEventPoints.points * getArtifactMachineEventPointMultiplier(syncedState.artifacts)),
        }
        const rawDartGain =
          hasMiniGame && syncedState.activeMiniGame
            ? getDartsForSpinProgress(syncedState.activeMiniGame.spinDartProgress ?? 0, spinCost)
            : { progress: syncedState.activeMiniGame?.spinDartProgress ?? 0, darts: 0 }
        const dartGain = rawDartGain
        const kingTokenGain = getKingTokensForSpinProgress(
          syncedState.kingTokenSpinProgress ?? 0,
          getArtifactKingTokenProgressBonus(spinCost, syncedState.artifacts),
        )
        const cardReward = reward.cardCount ?? (reward.cardId ? 1 : 0)
        const spinReward: GameReward = {
          coins: reward.coins,
          spins: reward.spins,
          shields: reward.shields,
          kingTokens: kingTokenGain.tokens,
          cards: cardReward,
        }
        let nextState: GameData = {
          ...syncedState,
          spins: syncedState.spins - spinCost,
          kingTokenSpinProgress: kingTokenGain.progress,
          lastSpinRegenAt: wasAtCap ? now : syncedState.lastSpinRegenAt,
          activeEvent: {
            ...syncedState.activeEvent,
            points: syncedState.activeEvent.points + eventPoints,
          },
          activeMachineEvent: syncedState.activeMachineEvent
            ? {
                ...syncedState.activeMachineEvent,
                points: syncedState.activeMachineEvent.points + scaledMachineEventPoints.points,
                lastGain:
                  scaledMachineEventPoints.points > 0
                    ? {
                        points: scaledMachineEventPoints.points,
                        wheatCount: scaledMachineEventPoints.symbolCount,
                        createdAt: now,
                      }
                    : syncedState.activeMachineEvent.lastGain,
              }
            : null,
          activeMiniGame: syncedState.activeMiniGame
            ? {
                ...syncedState.activeMiniGame,
                bonusDarts: syncedState.activeMiniGame.bonusDarts + dartGain.darts,
                spinDartProgress: dartGain.progress,
                lastGain:
                  dartGain.darts > 0
                    ? {
                        darts: dartGain.darts,
                        spins: spinCost,
                        createdAt: now,
                      }
                    : syncedState.activeMiniGame.lastGain,
              }
            : null,
          lastResult: {
            symbols,
            reward,
            createdAt: now,
          },
        }

        if (reward.cardId) {
          nextState = {
            ...nextState,
            cards: {
              ...nextState.cards,
              [reward.cardId]: nextState.cards[reward.cardId] + cardReward,
            },
            dailyMissions: updateDailyMissionProgress(nextState.dailyMissions, {
              cards: cardReward,
            }),
            weeklyMissions: updateWeeklyMissionProgress(nextState.weeklyMissions, {
              cards: cardReward,
            }),
          }
          spinReward.cards = 0
        }

        nextState = applyGameReward(nextState, spinReward, {
          spins: 1,
          raids: reward.npcEvent === 'raid' ? 1 : 0,
          attacks: reward.npcEvent === 'attack' ? 1 : 0,
        }, {
          spins: spinCost,
          raids: reward.npcEvent === 'raid' ? 1 : 0,
          attacks: reward.npcEvent === 'attack' ? 1 : 0,
        })

        if (reward.npcEvent) {
          nextState = tryGrantArtifact(nextState, 'war-banner', 0.01).state
        }

        const bombOutcome = applyBombEffect(nextState, symbols)
        nextState = {
          ...bombOutcome.state,
          lastResult: nextState.lastResult
            ? {
                ...nextState.lastResult,
                bombEffect: bombOutcome.effect,
              }
            : nextState.lastResult,
        }
        if (bombOutcome.effect) {
          nextState = {
            ...nextState,
            achievementStats: addAchievementProgress(nextState.achievementStats, {
              bombs: 1,
            }),
            dailyMissions: updateDailyMissionProgress(nextState.dailyMissions, {
              bombs: 1,
            }),
            weeklyMissions: updateWeeklyMissionProgress(nextState.weeklyMissions, {
              bombs: 1,
            }),
          }

          if (bombOutcome.effect.kind === 'shielded') {
            nextState = tryGrantArtifact(nextState, 'guardian-shield', 0.06).state
          } else if (bombOutcome.effect.kind === 'village') {
            nextState = tryGrantArtifact(nextState, 'red-dragon-flame', 0.04).state
          }
        }

        const bossDamage = bombOutcome.effect
          ? 0
          : Math.round(
              getBossSlotDamage(symbols, nextState.villageLevel, syncedState.machineMultiplier) *
                getArtifactBossDamageMultiplier(nextState.artifacts),
            )
        const bossOutcome = applyBossDamage(nextState, bossDamage)
        nextState = bossOutcome.state
        const bossHunterPoints =
          nextState.activeEvent.eventId === 'boss-hunter'
            ? getBossHunterDamagePoints(bossOutcome.damage, bossOutcome.defeated)
            : 0

        if (bossHunterPoints > 0) {
          nextState = {
            ...nextState,
            activeEvent: {
              ...nextState.activeEvent,
              points: nextState.activeEvent.points + bossHunterPoints,
            },
          }
        }
        const bossMessage =
          bossOutcome.damage > 0 && bossOutcome.bossName
            ? bossOutcome.defeated
              ? `${bossOutcome.bossName} vaincu : ${getRewardLabel(bossOutcome.reward ?? {})}.`
              : `${bossOutcome.bossName} subit ${bossOutcome.damage} dégâts.`
            : ''

        const machineEventMessage =
          scaledMachineEventPoints.points > 0 && syncedState.activeMachineEvent
            ? ` ${getMachineEventDefinition(syncedState.activeMachineEvent.eventId).name} +${scaledMachineEventPoints.points} point${scaledMachineEventPoints.points > 1 ? 's' : ''}.`
            : ''
        const dartMessage =
          dartGain.darts > 0
            ? ` Ballons Joyeux +${dartGain.darts} fléchette${dartGain.darts > 1 ? 's' : ''}.`
            : ''
        const kingTokenMessage =
          kingTokenGain.tokens > 0
            ? ` Roue du Roi +${kingTokenGain.tokens} jeton${kingTokenGain.tokens > 1 ? 's' : ''}.`
            : ''
        const bombMessage = bombOutcome.message ? ` ${bombOutcome.message}` : ''

        if (bossOutcome.defeated) {
          set({
            ...nextState,
            statusMessage: `${reward.message} Évènement +${eventPoints} points.${machineEventMessage}${dartMessage}${kingTokenMessage} ${bossMessage}`,
            lastFeedback: createFeedback(
              'boss',
              `${bossOutcome.bossName} vaincu !`,
              `${bossOutcome.bossName} tombe après ${bossOutcome.damage} dégâts. ${getRewardLabel(
                bossOutcome.reward ?? {},
              )}`,
              bossOutcome.reward,
            ),
          })
          return
        }

        const feedbackKind: FeedbackKind =
          bombOutcome.feedbackKind
            ? bombOutcome.feedbackKind
            : bossOutcome.defeated
             ? 'boss'
            : reward.npcEvent === 'raid'
             ? 'raid'
            : reward.npcEvent === 'attack'
               ? 'attack'
            : cardReward > 0
                 ? 'card'
                : reward.coins >= 2000 || reward.spins > 0 || reward.shields > 0
                   ? 'reward'
                  : 'spin'

        set({
          ...nextState,
          statusMessage: `${reward.message} Évènement +${eventPoints} points.${machineEventMessage}${dartMessage}${kingTokenMessage}${bombMessage}`,
          lastFeedback: createFeedback(
            feedbackKind,
            bombOutcome.title
              ? bombOutcome.title
              : feedbackKind === 'raid'
              ? 'Raid réussi !'
              : feedbackKind === 'attack'
                ? 'Attaque réussie !'
                : feedbackKind === 'card'
                  ? 'Carte trouvée !'
                  : feedbackKind === 'spin'
                    ? 'Gain de spin !'
                    : 'Grosse récompense !',
            bombOutcome.message
              ? `${bombOutcome.message} ${reward.message}`
              : `${reward.message} +${eventPoints} points d'évènement.${dartMessage}${kingTokenMessage}`,
            bombOutcome.effect
              ? undefined
              : {
                  coins: reward.coins,
                  spins: reward.spins,
                  shields: reward.shields,
                  kingTokens: kingTokenGain.tokens,
                  cards: cardReward,
                },
          ),
        })
      },

      upgradeBuilding: (buildingId) => {
        const state = syncGameSystems(get(), Date.now())
        const currentLevel = state.buildingLevels[buildingId]

        if (currentLevel >= BUILDING_MAX_LEVEL) {
          set({
            ...state,
            statusMessage: 'Ce bâtiment est déjà au niveau maximum.',
            lastFeedback: createFeedback('warning', 'Niveau max', 'Ce bâtiment est déjà terminé.'),
          })
          return
        }

        const baseCost = getDiscountedBuildingCost(
          getBuildingCost(currentLevel, state.villageLevel),
          state.activePotions,
        )
        const cost =
          Math.ceil(
            (baseCost *
              getPrestigeBuildingCostMultiplier(state.prestige) *
              getArtifactBuildingCostMultiplier(state.artifacts) *
              getFlashBuildingCostMultiplier(state.activeFlashEvent)) /
              100,
          ) * 100

        if (state.coins < cost) {
          set({
            ...state,
            statusMessage: `Il manque ${cost - state.coins} pièces pour améliorer.`,
            lastFeedback: createFeedback('warning', 'Pièces manquantes', `Il manque ${cost - state.coins} pièces.`),
          })
          return
        }

        set({
          ...state,
          coins: state.coins - cost,
          activeEvent:
            state.activeEvent.eventId === 'village-builder'
              ? {
                  ...state.activeEvent,
                  points: state.activeEvent.points + getVillageBuilderUpgradePoints(),
                }
              : state.activeEvent,
          activeSeason: {
            ...state.activeSeason,
            points: state.activeSeason.points + getSeasonPointsForProgress({ 'building-upgrades': 1 }, { constructions: 1 }),
          },
          chapterQuests: addChapterQuestProgress(state.chapterQuests, state.villageLevel, {
            'building-upgrades': 1,
          }),
          buildingLevels: {
            ...state.buildingLevels,
            [buildingId]: currentLevel + 1,
          },
          achievementStats: addAchievementProgress(state.achievementStats, {
            constructions: 1,
          }),
          dailyMissions: updateDailyMissionProgress(state.dailyMissions, {
            'building-upgrades': 1,
          }),
          weeklyMissions: updateWeeklyMissionProgress(state.weeklyMissions, {
            'building-upgrades': 1,
          }),
          statusMessage: 'Bâtiment amélioré. Le royaume prend forme.',
          lastFeedback: createFeedback('upgrade', 'Amélioration !', 'Un bâtiment gagne un niveau.'),
        })
      },

      advanceVillage: () => {
        const state = syncGameSystems(get(), Date.now())

        if (!canAdvanceVillage(state.buildingLevels)) {
          set({
            ...state,
            statusMessage: 'Tous les bâtiments doivent atteindre le niveau 5.',
            lastFeedback: createFeedback('warning', 'Village bloqué', 'Monte tous les bâtiments au niveau max.'),
          })
          return
        }

        const activeBoss = getBossForVillage(state.villageLevel)

        if (activeBoss && !isBossDefeated(state.defeatedBosses, activeBoss.id)) {
          set({
            ...state,
            statusMessage: `${activeBoss.name} bloque la route. Inflige-lui des dégâts avec attaque, raid ou une frappe payante.`,
            lastFeedback: createFeedback(
              'boss',
              'Boss en approche !',
              `${activeBoss.name} doit être vaincu avant le village suivant.`,
            ),
          })
          return
        }

        const nextMaxSpins = getMaxSpinsAfterVillageCompletion(state.villageLevel)
        const villageReward: GameReward = {
          coins: 5000,
          spins: 25,
          cards: 1,
          simpleChests: 1,
        }
        const rewardState = applyGameReward(
          {
            ...state,
            maxSpins: nextMaxSpins,
            villageLevel: state.villageLevel + 1,
            buildingLevels: createInitialBuildings(),
            activeEvent:
              state.activeEvent.eventId === 'village-builder'
                ? {
                    ...state.activeEvent,
                    points: state.activeEvent.points + getVillageBuilderCompletePoints(),
                  }
                : state.activeEvent,
          },
          villageReward,
          {
            'village-complete': 1,
          },
          {},
          state.villageLevel,
        )
        const maxSpinMessage =
          nextMaxSpins > state.maxSpins ? ` Max tours augmenté à ${nextMaxSpins}.` : ''

        set({
          ...rewardState,
          statusMessage: `Village terminé : ${getRewardLabel(villageReward)}.${maxSpinMessage}`,
          lastFeedback: createFeedback(
            'village',
            'Village terminé !',
            `${getRewardLabel(villageReward)}.${maxSpinMessage}`,
            villageReward,
          ),
        })
      },

      claimDailyMission: (missionId) => {
        const state = syncGameSystems(get(), Date.now())
        const mission = state.dailyMissions.find((item) => item.id === missionId)

        if (!mission || !mission.completed || mission.claimed) {
          set({
            ...state,
            statusMessage: 'Mission non réclamable pour le moment.',
            lastFeedback: createFeedback('warning', 'Quête verrouillée', 'Termine la mission avant de récupérer.'),
          })
          return
        }

        const reward = missionRewardToGameReward(mission.reward)
        const missions = state.dailyMissions.map((item) =>
          item.id === missionId ? { ...item, claimed: true } : item,
        )
        const rewardState = applyGameReward({ ...state, dailyMissions: missions }, reward)

        set({
          ...rewardState,
          statusMessage: `Mission réclamée : ${getRewardLabel(reward)}.`,
          lastFeedback: createFeedback('daily', 'Mission récupérée !', getRewardLabel(reward), reward),
        })
      },

      claimWeeklyMission: (missionId) => {
        const state = syncGameSystems(get(), Date.now())
        const mission = state.weeklyMissions.find((item) => item.id === missionId)

        if (!mission || !mission.completed || mission.claimed) {
          set({
            ...state,
            statusMessage: 'Quête hebdomadaire non réclamable pour le moment.',
            lastFeedback: createFeedback('warning', 'Quête verrouillée', 'Termine la quête avant de récupérer.'),
          })
          return
        }

        const reward = missionRewardToGameReward(mission.reward)
        const missions = state.weeklyMissions.map((item) =>
          item.id === missionId ? { ...item, claimed: true } : item,
        )
        let rewardState = applyGameReward({ ...state, weeklyMissions: missions }, reward)
        rewardState = tryGrantArtifact(rewardState, 'recharge-hourglass', 0.18).state
        rewardState = tryGrantArtifact(rewardState, 'guardian-shield', 0.08).state

        set({
          ...rewardState,
          statusMessage: `Quête hebdomadaire réclamée : ${getRewardLabel(reward)}.`,
          lastFeedback: createFeedback('daily', 'Quête hebdomadaire !', getRewardLabel(reward), reward),
        })
      },

      claimDailyChest: () => {
        const now = Date.now()
        const state = syncGameSystems(get(), now)

        if (isToday(state.lastDailyChestClaimAt, now)) {
          set({
            ...state,
            statusMessage: 'Le coffre quotidien a déjà été réclamé aujourd’hui.',
            lastFeedback: createFeedback('warning', 'Coffre en repos', 'Reviens demain.'),
          })
          return
        }

        const reward = rollDailyChestReward(state.villageLevel)
        const rewardState = applyGameReward(state, reward)

        set({
          ...rewardState,
          lastDailyChestClaimAt: now,
          statusMessage: `Coffre quotidien réclamé : ${getRewardLabel(reward)}.`,
          lastFeedback: createFeedback('chest', 'Coffre du jour !', getRewardLabel(reward), reward),
        })
      },

      claimDailyReward: () => {
        const now = Date.now()
        const state = syncGameSystems(get(), now)
        const todayKey = getLocalDateKey(now)

        if (!canClaimDailyReward(state.dailyReward, todayKey)) {
          set({
            ...state,
            statusMessage: 'La récompense journalière a déjà été récupérée aujourd’hui.',
            lastFeedback: createFeedback('warning', 'Déjà récupéré', 'Reviens demain pour avancer sur la piste des 7 jours.'),
          })
          return
        }

        const reward = getDailyReward(state.dailyReward.day, state.villageLevel)
        const rewardState = applyGameReward(
          {
            ...state,
            dailyReward: getNextDailyRewardState(state.dailyReward, todayKey),
          },
          reward,
        )

        set({
          ...rewardState,
          statusMessage: `Récompense jour ${state.dailyReward.day} récupérée : ${getRewardLabel(reward)}.`,
          lastFeedback: createFeedback(
            'daily',
            `Jour ${state.dailyReward.day} récupéré !`,
            getRewardLabel(reward),
            reward,
          ),
        })
      },

      claimEventMilestone: (points) => {
        const state = syncGameSystems(get(), Date.now())
        const eventDefinition = getEventDefinition(state.activeEvent.eventId)
        const milestone = state.activeEvent.points >= points
        const alreadyClaimed = state.activeEvent.claimedMilestones.includes(points)

        if (!milestone || alreadyClaimed) {
          set({
            ...state,
            statusMessage: 'Palier event non réclamable pour le moment.',
            lastFeedback: createFeedback('warning', 'Palier verrouillé', "Gagne plus de points d'évènement."),
          })
          return
        }

        const eventMilestone = eventDefinition.milestones.find((item) => item.points === points)

        if (!eventMilestone) {
          set({
            ...state,
            statusMessage: 'Palier event inconnu.',
            lastFeedback: createFeedback('warning', 'Unknown Milestone', 'This reward is not available.'),
          })
          return
        }

        const milestoneIndex = eventDefinition.milestones.findIndex((item) => item.points === points)
        const isLastMilestone = milestoneIndex === eventDefinition.milestones.length - 1
        const eventBonusReward = isLastMilestone ? getArtifactEventBonusReward(state.artifacts) : {}
        const reward = mergeRewards([
          scaleReward(eventMilestone.reward, getPrestigeEventRewardMultiplier(state.prestige)),
          eventBonusReward,
        ])
        let rewardState = applyGameReward(
          {
            ...state,
            activeEvent: {
              ...state.activeEvent,
              claimedMilestones: [...state.activeEvent.claimedMilestones, points],
            },
          },
          reward,
        )
        const artifactDrop = tryGrantArtifact(rewardState, 'festival-medallion', isLastMilestone ? 0.2 : 0.04)
        rewardState = artifactDrop.state

        set({
          ...rewardState,
          statusMessage: `Palier ${eventDefinition.name} réclamé : ${getRewardLabel(reward)}.${artifactDrop.message}`,
          lastFeedback: createFeedback(
            'event',
            'Récompense évènement !',
            `${getRewardLabel(reward)}${artifactDrop.message}`,
            reward,
          ),
        })
      },

      claimMachineEventMilestone: (points) => {
        const state = syncGameSystems(get(), Date.now())

        if (!state.activeMachineEvent) {
          set({
            ...state,
            statusMessage: 'Aucun evenement de machine actif.',
            lastFeedback: createFeedback('warning', 'Evenement termine', 'Aucun evenement de machine n est actif.'),
          })
          return
        }

        const eventDefinition = getMachineEventDefinition(state.activeMachineEvent.eventId)
        const eventMilestone = eventDefinition.milestones.find((item) => item.points === points)
        const reached = state.activeMachineEvent.points >= points
        const alreadyClaimed = eventMilestone
          ? isMachineEventMilestoneClaimed(state.activeMachineEvent, eventMilestone)
          : false

        if (!eventMilestone || !reached || alreadyClaimed) {
          set({
            ...state,
            statusMessage: 'Palier recolte non reclamable pour le moment.',
            lastFeedback: createFeedback('warning', 'Palier verrouille', 'Gagne plus de Points de Recolte.'),
          })
          return
        }

        const artifactBonusReward =
          eventMilestone.level % 10 === 0 ? getArtifactEventBonusReward(state.artifacts) : {}
        const reward = mergeRewards([
          scaleReward(
            resolveVillageScaledReward(eventMilestone.reward, state.villageLevel),
            getPrestigeEventRewardMultiplier(state.prestige),
          ),
          artifactBonusReward,
        ])
        let rewardState = applyGameReward(
          {
            ...state,
            activeMachineEvent: {
              ...state.activeMachineEvent,
              claimedMilestones: [...state.activeMachineEvent.claimedMilestones, points],
              claimedMilestoneLevels: [
                ...getClaimedMachineEventLevels(state.activeMachineEvent).filter(
                  (level) => level !== eventMilestone.level,
                ),
                eventMilestone.level,
              ],
            },
          },
          reward,
        )
        let artifactMessage = ''

        if (state.activeMachineEvent.eventId === 'harvest-festival' && eventMilestone.level === 50) {
          const result = grantArtifact(rewardState, 'gromm-scythe')
          rewardState = result.state
          artifactMessage += result.message
        }

        if (state.activeMachineEvent.eventId === 'forge-titans') {
          const result = tryGrantArtifact(
            rewardState,
            'titans-hammer',
            eventMilestone.level === 50 ? 1 : eventMilestone.level % 10 === 0 ? 0.55 : 0.08,
          )
          rewardState = result.state
          artifactMessage += result.message
        }

        if (eventMilestone.level % 10 === 0) {
          const result = tryGrantArtifact(rewardState, 'festival-medallion', 0.16)
          rewardState = result.state
          artifactMessage += result.message
        }

        set({
          ...rewardState,
          statusMessage: `${eventDefinition.name} niveau ${eventMilestone.level} réclamé : ${getRewardLabel(reward)}.${artifactMessage}`,
          lastFeedback: createFeedback(
            'event',
            'Récompense évènement !',
            `${getRewardLabel(reward)}${artifactMessage}`,
            reward,
          ),
        })
      },

      popMiniGameBalloon: (balloonId) => {
        const now = Date.now()
        const state = syncGameSystems(get(), now)
        const miniGame = state.activeMiniGame

        if (!miniGame) {
          set({
            ...state,
            statusMessage: 'Aucun mini-jeu actif.',
            lastFeedback: createFeedback('warning', 'Mini-jeu terminé', 'Ballons Joyeux n’est plus disponible.'),
          })
          return
        }

        if (miniGame.completed) {
          set({
            ...state,
            statusMessage: `${miniGame.name} est déjà terminé.`,
            lastFeedback: createFeedback('warning', 'Mini-jeu terminé', 'Tous les jackpots ont été trouvés.'),
          })
          return
        }

        const balloon = miniGame.balloons.find((item) => item.id === balloonId)

        if (!balloon || balloon.popped) {
          set({
            ...state,
            statusMessage: 'Ce ballon n’est plus disponible.',
            lastFeedback: createFeedback('warning', 'Ballon indisponible', 'Choisis un autre ballon.'),
          })
          return
        }

        if (miniGame.freeDarts + miniGame.bonusDarts <= 0) {
          const toolName = miniGame.eventId === 'gem-mine' ? 'pioche' : 'fléchette'
          set({
            ...state,
            statusMessage: `Aucune ${toolName} disponible.`,
            lastFeedback: createFeedback('warning', `Pas de ${toolName}`, `Joue 1000 spins ou attends la ${toolName} gratuite.`),
          })
          return
        }

        const usesFreeDart = miniGame.freeDarts > 0
        const poppedBalloons = miniGame.balloons.map((item) =>
          item.id === balloonId ? { ...item, popped: true } : item,
        )
        let nextMiniGame: ActiveMiniGame = {
          ...miniGame,
          freeDarts: usesFreeDart ? miniGame.freeDarts - 1 : miniGame.freeDarts,
          bonusDarts: usesFreeDart ? miniGame.bonusDarts : miniGame.bonusDarts - 1,
          lastFreeDartAt: usesFreeDart ? now : miniGame.lastFreeDartAt,
          balloons: poppedBalloons,
        }

        const reward = scaleReward(
          resolveVillageScaledReward(balloon.reward, state.villageLevel),
          getPrestigeEventRewardMultiplier(state.prestige),
        )
        const rewardLabel = getRewardLabel(reward)
        let title = 'Ballon éclaté !'
        let statusMessage = `Ballon éclaté : ${rewardLabel}.`

        if (balloon.isJackpot) {
          const nextLevel = miniGame.level + 1
          const miniGameMaxLevel = miniGame.eventId === 'gem-mine' ? GEM_MINE_MAX_LEVEL : HAPPY_BALLOONS_MAX_LEVEL
          const completed = miniGame.level >= miniGameMaxLevel
          nextMiniGame = {
            ...nextMiniGame,
            level: completed ? miniGame.level : nextLevel,
            balloons: completed ? poppedBalloons : createMiniGameLevel(miniGame.eventId, nextLevel),
            completed,
          }
          title = completed ? 'Jackpot final !' : 'Jackpot trouvé !'
          statusMessage = completed
            ? `${miniGame.name} terminé : ${rewardLabel}.`
            : `Jackpot niveau ${miniGame.level} : ${rewardLabel}. Passage au niveau ${nextLevel}.`
        }

        const rewardState = applyGameReward(
          {
            ...state,
            activeMiniGame: nextMiniGame,
          },
          reward,
        )

        set({
          ...rewardState,
          statusMessage,
          lastFeedback: createFeedback(
            'minigame',
            title,
            balloon.isJackpot
              ? `${rewardLabel}${nextMiniGame.completed ? '' : ` · Niveau ${nextMiniGame.level}`}`
              : rewardLabel,
            reward,
          ),
        })
      },

      spinRewardWheel: () => {
        const now = Date.now()
        const state = syncGameSystems(get(), now)

        if (!canSpinRewardWheel(state.rewardWheel, now)) {
          set({
            ...state,
            statusMessage: 'La roue sera disponible plus tard.',
            lastFeedback: createFeedback('warning', 'Roue en recharge', 'Tu peux tourner la roue une fois par heure.'),
          })
          return
        }

        const wheelResult = rollRewardWheel(state.rewardWheel, state.villageLevel, now)
        const rewardState = applyGameReward(
          {
            ...state,
            rewardWheel: wheelResult.wheel,
          },
          wheelResult.reward,
          {
            'wheel-spins': 1,
          },
        )

        set({
          ...rewardState,
          statusMessage: `Roue niveau ${wheelResult.wheel.lastResult?.level ?? state.rewardWheel.level} : ${getRewardLabel(wheelResult.reward)}.`,
          lastFeedback: createFeedback(
            'wheel',
            wheelResult.prize.id === 'jackpot' ? 'Jackpot de la roue !' : 'Roue royale !',
            `${wheelResult.prize.label} niveau ${wheelResult.wheel.lastResult?.level ?? state.rewardWheel.level} : ${getRewardLabel(
              wheelResult.reward,
            )}`,
            wheelResult.reward,
          ),
        })
      },

      spinKingWheel: () => {
        const now = Date.now()
        const state = syncGameSystems(get(), now)

        if (state.kingTokens <= 0) {
          set({
            ...state,
            statusMessage: 'Il faut un jeton du roi pour tourner cette roue.',
            lastFeedback: createFeedback('warning', 'Jeton manquant', 'Gagne des jetons du roi avec les spins ou les évènements.'),
          })
          return
        }

        const wheelResult = rollKingWheel(state.kingWheel, state.villageLevel, now)
        let rewardState = applyGameReward(
          {
            ...state,
            kingTokens: state.kingTokens - 1,
            kingWheel: wheelResult.wheel,
          },
          wheelResult.reward,
          {
            'king-wheel-spins': 1,
          },
        )
        const resultLevel = wheelResult.wheel.lastResult?.level ?? state.kingWheel.level
        const artifactDrop =
          wheelResult.prize.id === 'jackpot'
            ? tryGrantArtifact(rewardState, 'first-king-crown', 0.35)
            : tryGrantArtifact(rewardState, 'cracked-royal-token', 0.12)
        rewardState = artifactDrop.state

        set({
          ...rewardState,
          statusMessage: `Roue du Roi niveau ${resultLevel} : ${getRewardLabel(wheelResult.reward)}.${artifactDrop.message}`,
          lastFeedback: createFeedback(
            'wheel',
            wheelResult.prize.id === 'jackpot' ? 'Jackpot du Roi !' : 'Roue du Roi !',
            `${wheelResult.prize.label} niveau ${resultLevel} : ${getRewardLabel(wheelResult.reward)}${artifactDrop.message}`,
            wheelResult.reward,
          ),
        })
      },

      claimRoyalTreeReward: () => {
        const now = Date.now()
        const state = syncGameSystems(get(), now)
        const treeResult = rollRoyalTreeReward(
          state.royalTree,
          state.villageLevel,
          now,
          getFlashRoyalTreeSpeedMultiplier(state.activeFlashEvent),
        )
        const treeReward = scaleReward(
          treeResult.reward,
          getPrestigeTreeRewardMultiplier(state.prestige) * getArtifactTreeRewardMultiplier(state.artifacts),
        )

        if (treeResult.hours <= 0) {
          set({
            ...state,
            statusMessage: 'L’arbre royal n’a pas encore de récolte prête.',
            lastFeedback: createFeedback('warning', 'Récolte en pousse', 'Reviens quand une heure de production est prête.'),
          })
          return
        }

        let rewardState = applyGameReward(
          {
            ...state,
            royalTree: {
              ...state.royalTree,
              lastClaimAt: treeResult.nextClaimAt,
              lastClaim: {
                reward: treeReward,
                hours: treeResult.hours,
                createdAt: now,
              },
            },
          },
          treeReward,
          {
            'tree-harvests': 1,
          },
          {
            treeHarvests: 1,
          },
        )
        const artifactDrop = tryGrantArtifactFromAttempts(
          rewardState,
          'world-tree-seed',
          0.04,
          treeResult.hours,
        )
        rewardState = artifactDrop.state

        set({
          ...rewardState,
          statusMessage: `Arbre royal : ${treeResult.hours}h récoltée${treeResult.hours > 1 ? 's' : ''}, ${getRewardLabel(treeReward)}.${artifactDrop.message}`,
          lastFeedback: createFeedback(
            'tree',
            'Récolte royale !',
            `${treeResult.hours}h : ${getRewardLabel(treeReward)}${artifactDrop.message}`,
            treeReward,
          ),
        })
      },

      upgradeRoyalTree: () => {
        const now = Date.now()
        const state = syncGameSystems(get(), now)

        if (state.royalTree.level >= 200) {
          set({
            ...state,
            statusMessage: 'L’arbre royal est déjà au niveau maximum.',
            lastFeedback: createFeedback('warning', 'Arbre maximum', 'Toutes les branches royales sont éveillées.'),
          })
          return
        }

        const cost = getRoyalTreeUpgradeCost(state.royalTree.level, state.villageLevel)

        if (state.coins < cost) {
          set({
            ...state,
            statusMessage: `Il manque ${cost - state.coins} pièces pour faire grandir l’arbre.`,
            lastFeedback: createFeedback('warning', 'Pièces manquantes', `Il manque ${cost - state.coins} pièces.`),
          })
          return
        }

        set({
          ...state,
          coins: state.coins - cost,
          royalTree: {
            ...state.royalTree,
            level: state.royalTree.level + 1,
          },
          statusMessage: `Arbre royal amélioré au niveau ${state.royalTree.level + 1}.`,
          lastFeedback: createFeedback('tree', 'Arbre amélioré !', `Niveau ${state.royalTree.level + 1}`),
        })
      },

      performPrestige: () => {
        const now = Date.now()
        const state = syncGameSystems(get(), now)
        const prestigePoints = getPrestigePointsForVillage(state.villageLevel)

        if (prestigePoints <= 0) {
          set({
            ...state,
            statusMessage: `Le prestige se débloque au village ${PRESTIGE_MIN_VILLAGE_LEVEL}.`,
            lastFeedback: createFeedback(
              'warning',
              'Prestige verrouillé',
              `Atteins le village ${PRESTIGE_MIN_VILLAGE_LEVEL} pour obtenir tes premiers points.`,
            ),
          })
          return
        }

        set({
          ...state,
          coins: 0,
          spins: INITIAL_SPINS,
          maxSpins: MAX_SPINS,
          shields: 0,
          villageLevel: 1,
          buildingLevels: createInitialBuildings(),
          bossHp: createInitialBossHp(),
          defeatedBosses: [],
          lastSpinRegenAt: now,
          prestige: {
            ...state.prestige,
            level: state.prestige.level + 1,
            points: state.prestige.points + prestigePoints,
            totalPoints: state.prestige.totalPoints + prestigePoints,
            highestVillageLevel: Math.max(state.prestige.highestVillageLevel, state.villageLevel),
            lastPrestigeAt: now,
            lastGain: {
              points: prestigePoints,
              villageLevel: state.villageLevel,
              createdAt: now,
            },
          },
          statusMessage: `Prestige royal : +${prestigePoints} point${prestigePoints > 1 ? 's' : ''} de prestige.`,
          lastFeedback: createFeedback(
            'prestige',
            'Prestige royal !',
            `Village ${state.villageLevel} converti en ${prestigePoints} point${prestigePoints > 1 ? 's' : ''}.`,
          ),
        })
      },

      buyPrestigeTalent: (talentId) => {
        const state = syncGameSystems(get(), Date.now())
        const talent = getPrestigeTalentDefinition(talentId)
        const currentLevel = state.prestige.talents[talentId]

        if (currentLevel >= talent.maxLevel) {
          set({
            ...state,
            statusMessage: `${talent.name} est déjà au niveau maximum.`,
            lastFeedback: createFeedback('warning', 'Talent maximum', `${talent.name} est déjà complet.`),
          })
          return
        }

        const cost = getPrestigeTalentCost(talentId, currentLevel)

        if (state.prestige.points < cost) {
          set({
            ...state,
            statusMessage: `Il manque ${cost - state.prestige.points} point${cost - state.prestige.points > 1 ? 's' : ''} de prestige.`,
            lastFeedback: createFeedback('warning', 'Points insuffisants', `Prestige encore ${cost - state.prestige.points}.`),
          })
          return
        }

        set({
          ...state,
          prestige: {
            ...state.prestige,
            points: state.prestige.points - cost,
            talents: {
              ...state.prestige.talents,
              [talentId]: currentLevel + 1,
            },
          },
          statusMessage: `${talent.name} amélioré au niveau ${currentLevel + 1}.`,
          lastFeedback: createFeedback('prestige', 'Talent permanent !', `${talent.name} niveau ${currentLevel + 1}.`),
        })
      },

      forgeArtifact: (artifactId) => {
        const state = syncGameSystems(get(), Date.now())
        const artifact = getArtifactDefinition(artifactId)
        const currentLevel = state.artifacts[artifactId] ?? 0
        const cost = getArtifactForgeCost(state.artifacts, artifactId)

        if (cost <= 0 || currentLevel >= artifact.maxLevel) {
          set({
            ...state,
            statusMessage: `${artifact.name} est déjà au niveau maximum.`,
            lastFeedback: createFeedback('warning', 'Artefact maximum', `${artifact.name} ne peut plus être forgé.`),
          })
          return
        }

        if ((state.artifactFragments[artifactId] ?? 0) < cost) {
          set({
            ...state,
            statusMessage: `Il manque ${cost - (state.artifactFragments[artifactId] ?? 0)} fragments pour forger ${artifact.name}.`,
            lastFeedback: createFeedback('warning', 'Fragments insuffisants', `Encore ${cost - (state.artifactFragments[artifactId] ?? 0)} fragments.`),
          })
          return
        }

        const result = addArtifactLevel(state.artifacts, artifactId)

        set({
          ...state,
          artifacts: result.artifacts,
          artifactFragments: {
            ...state.artifactFragments,
            [artifactId]: state.artifactFragments[artifactId] - cost,
          },
          statusMessage: `${artifact.name} forgé au niveau ${result.level}.`,
          lastFeedback: createFeedback('artifact', 'Forge réussie !', `${artifact.name} niveau ${result.level}.`),
        })
      },

      claimPrestigeMajorMilestone: (level) => {
        const state = syncGameSystems(get(), Date.now())
        const milestone = prestigeMajorMilestones.find((item) => item.level === level)

        if (!milestone || state.prestige.level < level || state.prestige.claimedMajorMilestones.includes(level)) {
          set({
            ...state,
            statusMessage: 'Palier de prestige non réclamable.',
            lastFeedback: createFeedback('warning', 'Palier verrouillé', 'Continue à gagner du prestige.'),
          })
          return
        }

        const reward = resolveVillageScaledReward(milestone.reward, state.villageLevel)
        const rewardState = applyGameReward(
          {
            ...state,
            prestige: {
              ...state.prestige,
              claimedMajorMilestones: [...state.prestige.claimedMajorMilestones, level],
            },
          },
          reward,
        )

        set({
          ...rewardState,
          statusMessage: `Palier prestige ${level} réclamé : ${getRewardLabel(reward)}.`,
          lastFeedback: createFeedback('prestige', milestone.title, getRewardLabel(reward), reward),
        })
      },

      claimSeasonTier: (tier) => {
        const state = syncGameSystems(get(), Date.now())
        const definition = getSeasonDefinition(state.activeSeason.seasonId)
        const seasonTier = definition.tiers.find((item) => item.tier === tier)

        if (!seasonTier || state.activeSeason.points < seasonTier.points || state.activeSeason.claimedTiers.includes(tier)) {
          set({
            ...state,
            statusMessage: 'Palier de saison non réclamable.',
            lastFeedback: createFeedback('warning', 'Palier verrouillé', 'Continue les actions pour avancer dans la saison.'),
          })
          return
        }

        const reward = resolveVillageScaledReward(seasonTier.reward, state.villageLevel)
        const rewardState = applyGameReward(
          {
            ...state,
            activeSeason: {
              ...state.activeSeason,
              claimedTiers: [...state.activeSeason.claimedTiers, tier],
            },
          },
          reward,
        )

        set({
          ...rewardState,
          statusMessage: `Saison palier ${tier} : ${getRewardLabel(reward)}.`,
          lastFeedback: createFeedback('season', 'Palier de saison !', getRewardLabel(reward), reward),
        })
      },

      claimChapterQuestReward: (chapterId) => {
        const state = syncGameSystems(get(), Date.now())
        const claimableDefinition = getClaimableChapterQuestDefinitions(state.chapterQuests)[0]
        const definition =
          (chapterId
            ? getChapterQuestDefinitions().find((item) => item.id === chapterId)
            : claimableDefinition) ?? getChapterQuestDefinition(state.villageLevel)
        const claimed = state.chapterQuests.claimedChapterIds.includes(definition.id)
        const complete = isChapterQuestComplete(state.chapterQuests, definition)

        if (!complete || claimed) {
          set({
            ...state,
            statusMessage: claimed ? 'Chapitre déjà réclamé.' : 'Chapitre non terminé pour le moment.',
            lastFeedback: createFeedback(
              'warning',
              claimed ? 'Chapitre réclamé' : 'Chapitre verrouillé',
              claimed ? 'La récompense de ce chapitre est déjà prise.' : 'Termine tous les objectifs du chapitre.',
            ),
          })
          return
        }

        const reward = resolveVillageScaledReward(definition.reward, state.villageLevel)
        const rewardState = applyGameReward(
          {
            ...state,
            chapterQuests: {
              ...state.chapterQuests,
              claimedChapterIds: [...state.chapterQuests.claimedChapterIds, definition.id],
            },
          },
          reward,
        )

        set({
          ...rewardState,
          statusMessage: `Chapitre ${definition.subtitle} terminé : ${getRewardLabel(reward)}.`,
          lastFeedback: createFeedback(
            'chapter',
            `${definition.title} terminé !`,
            `${definition.narration} ${getRewardLabel(reward)}.`,
            reward,
          ),
        })
      },

      openSimpleChest: () => {
        get().openChest('common')
      },

      openChest: (rarity) => {
        const state = syncGameSystems(get(), Date.now())

        if (state.chests[rarity] <= 0) {
          set({
            ...state,
            statusMessage: 'Aucun coffre de cette rareté disponible.',
            lastFeedback: createFeedback('warning', 'Aucun coffre', 'Gagne ou achète ce coffre.'),
          })
          return
        }

        const chestReward = applyFlashChestBonus(
          rollChestReward(rarity, state.villageLevel),
          state.activeFlashEvent,
        )
        const { potions = 0, ...reward } = chestReward
        const bonusReward = rollArtifactChestBonus(state.artifacts, state.villageLevel)
        const totalReward = mergeRewards([reward, bonusReward])
        const potionGain = Math.min(5, potions)
        let rewardState = applyGameReward(
          {
            ...state,
            chests: {
              ...state.chests,
              [rarity]: state.chests[rarity] - 1,
            },
            potions: addRandomPotions(state.potions, potionGain),
          },
          totalReward,
          {
            chests: 1,
          },
          {
            chests: 1,
          },
        )
        const keyDropChanceByRarity: Record<ChestRarity, number> = {
          common: 0.015,
          rare: 0.03,
          epic: 0.06,
          legendary: 0.1,
          mythic: 0.18,
        }
        let artifactMessage = ''
        const keyDrop = tryGrantArtifact(rewardState, 'ancient-chest-key', keyDropChanceByRarity[rarity])
        rewardState = keyDrop.state
        artifactMessage += keyDrop.message

        if (rarity === 'legendary' || rarity === 'mythic') {
          const compassDrop = tryGrantArtifact(rewardState, 'lost-isles-compass', 0.08)
          rewardState = compassDrop.state
          artifactMessage += compassDrop.message
        }

        set({
          ...rewardState,
          statusMessage: `Coffre ouvert : ${getRewardLabel(totalReward)}${potionGain > 0 ? `, +${potionGain} potion` : ''}.${artifactMessage}`,
          lastFeedback: createFeedback(
            'chest',
            'Coffre ouvert !',
            `${getRewardLabel(totalReward)}${potionGain > 0 ? `, +${potionGain} potion` : ''}${artifactMessage}`,
            totalReward,
          ),
        })
      },

      openAllChests: () => {
        const state = syncGameSystems(get(), Date.now())
        const totalChests = CHEST_RARITIES.reduce((total, rarity) => total + state.chests[rarity], 0)

        if (totalChests <= 0) {
          set({
            ...state,
            statusMessage: 'Aucun coffre disponible.',
            lastFeedback: createFeedback('warning', 'Aucun coffre', 'Gagne ou achète des coffres avant de tout ouvrir.'),
          })
          return
        }

        const rewards: GameReward[] = []
        let totalPotions = 0
        const openedByRarity = createInitialChestInventory()

        CHEST_RARITIES.forEach((rarity) => {
          openedByRarity[rarity] = state.chests[rarity]
          for (let index = 0; index < state.chests[rarity]; index += 1) {
            const chestReward = applyFlashChestBonus(
              rollChestReward(rarity, state.villageLevel),
              state.activeFlashEvent,
            )
            const { potions = 0, ...reward } = chestReward
            rewards.push(reward)
            rewards.push(rollArtifactChestBonus(state.artifacts, state.villageLevel))
            totalPotions += potions
          }
        })

        const potionGain = Math.min(5, totalPotions)
        const reward = {
          ...mergeRewards(rewards),
          randomPotions: potionGain,
        }
        let rewardState = applyGameReward(
          {
            ...state,
            chests: createInitialChestInventory(),
          },
          reward,
          {
            chests: totalChests,
          },
          {
            chests: totalChests,
          },
        )
        const keyDrop = tryGrantArtifactFromAttempts(rewardState, 'ancient-chest-key', 0.025, totalChests)
        rewardState = keyDrop.state
        const compassDrop = tryGrantArtifactFromAttempts(
          rewardState,
          'lost-isles-compass',
          0.08,
          openedByRarity.legendary + openedByRarity.mythic,
        )
        rewardState = compassDrop.state
        const artifactMessage = `${keyDrop.message}${compassDrop.message}`

        set({
          ...rewardState,
          statusMessage: `${totalChests} coffres ouverts : ${getRewardLabel(reward)}.${artifactMessage}`,
          lastFeedback: createFeedback(
            'chest',
            'Coffres ouverts !',
            `${totalChests} coffre${totalChests > 1 ? 's' : ''} : ${getRewardLabel(reward)}${artifactMessage}`,
            reward,
          ),
        })
      },

      toggleMusic: () => {
        set((state) => ({ musicEnabled: !state.musicEnabled }))
      },

      toggleSound: () => {
        set((state) => ({ soundEnabled: !state.soundEnabled }))
      },

      setMachineMultiplier: (multiplier) => {
        if (!MACHINE_MULTIPLIERS.includes(multiplier)) {
          return
        }

        set({ machineMultiplier: multiplier })
      },

      buyChest: (rarity) => {
        const state = syncGameSystems(get(), Date.now())
        const cost = getChestCost(rarity, state.villageLevel)

        if (state.coins < cost) {
          set({
            ...state,
            statusMessage: `Il manque ${cost - state.coins} pièces pour acheter ce coffre.`,
            lastFeedback: createFeedback('warning', 'Pièces manquantes', `Il manque ${cost - state.coins} pièces.`),
          })
          return
        }

        set({
          ...state,
          coins: state.coins - cost,
          chests: {
            ...state.chests,
            [rarity]: state.chests[rarity] + 1,
          },
          statusMessage: `Coffre acheté pour ${cost.toLocaleString('fr-FR')} pièces.`,
          lastFeedback: createFeedback('shop', 'Coffre acheté !', `-${cost.toLocaleString('fr-FR')} pièces`),
        })
      },

      buyPotion: (potionId) => {
        const state = syncGameSystems(get(), Date.now())
        const definition = getPotionDefinition(potionId)
        const cost = getPotionCost(potionId, state.potionPurchaseCounts[potionId], state.villageLevel)

        if (state.coins < cost) {
          set({
            ...state,
            statusMessage: `Il manque ${cost - state.coins} pièces pour acheter ${definition.name}.`,
            lastFeedback: createFeedback('warning', 'Pièces manquantes', `Il manque ${cost - state.coins} pièces.`),
          })
          return
        }

        set({
          ...state,
          coins: state.coins - cost,
          potions: {
            ...state.potions,
            [potionId]: state.potions[potionId] + 1,
          },
          potionPurchaseCounts: {
            ...state.potionPurchaseCounts,
            [potionId]: state.potionPurchaseCounts[potionId] + 1,
          },
          statusMessage: `${definition.name} achetée pour ${cost.toLocaleString('fr-FR')} pièces.`,
          lastFeedback: createFeedback('shop', 'Potion achetée !', definition.name),
        })
      },

      usePotion: (potionId) => {
        const now = Date.now()
        const state = syncGameSystems(get(), now)
        const definition = getPotionDefinition(potionId)

        if (state.potions[potionId] <= 0) {
          set({
            ...state,
            statusMessage: `Aucune ${definition.name} en inventaire.`,
            lastFeedback: createFeedback('warning', 'Potion manquante', 'Passe par la boutique pour en acheter.'),
          })
          return
        }

        set({
          ...state,
          potions: {
            ...state.potions,
            [potionId]: state.potions[potionId] - 1,
          },
          activePotions: {
            ...state.activePotions,
            [potionId]: now + POTION_DURATION_MS,
          },
          achievementStats: addAchievementProgress(state.achievementStats, {
            potions: 1,
          }),
          dailyMissions: updateDailyMissionProgress(state.dailyMissions, {
            potions: 1,
          }),
          weeklyMissions: updateWeeklyMissionProgress(state.weeklyMissions, {
            potions: 1,
          }),
          activeSeason: {
            ...state.activeSeason,
            points: state.activeSeason.points + getSeasonPointsForProgress({ potions: 1 }, {}),
          },
          statusMessage: `${definition.name} activée pendant 10 minutes.`,
          lastFeedback: createFeedback('potion', 'Potion activée !', definition.description),
        })
      },

      exchangeCard: (cardId) => {
        const state = syncGameSystems(get(), Date.now())
        const card = getCardDefinition(cardId)

        if (!card) {
          set({
            ...state,
            statusMessage: 'Carte introuvable.',
            lastFeedback: createFeedback('warning', 'Carte inconnue', 'Cette carte n existe pas.'),
          })
          return
        }

        if (state.cardExchangeTokens <= 0) {
          set({
            ...state,
            statusMessage: 'Aucun jeton d échange de carte disponible.',
            lastFeedback: createFeedback('warning', 'Jeton manquant', 'Remplis la jauge de poussière pour gagner un jeton.'),
          })
          return
        }

        if ((state.cards[cardId] ?? 0) > 0) {
          set({
            ...state,
            statusMessage: 'Cette carte est déjà dans ta collection.',
            lastFeedback: createFeedback('warning', 'Carte déjà obtenue', 'Utilise le jeton sur une carte verrouillée.'),
          })
          return
        }

        const nextCards = {
          ...state.cards,
          [cardId]: 1,
        }

        let nextState: GameData = {
          ...state,
          cardExchangeTokens: state.cardExchangeTokens - 1,
          cards: nextCards,
          achievementStats: addAchievementProgress(state.achievementStats, {
            cards: 1,
          }),
          dailyMissions: updateDailyMissionProgress(state.dailyMissions, {
            cards: 1,
          }),
          weeklyMissions: updateWeeklyMissionProgress(state.weeklyMissions, {
            cards: 1,
          }),
          statusMessage: '',
          lastFeedback: state.lastFeedback,
        }
        const grimoireDrop = tryGrantArtifact(nextState, 'duplicates-grimoire', 0.2)
        nextState = grimoireDrop.state
        const destinyDrop = tryGrantArtifact(nextState, 'destiny-card', 0.12)
        nextState = destinyDrop.state
        const artifactMessage = `${grimoireDrop.message}${destinyDrop.message}`

        set({
          ...nextState,
          statusMessage: `Échange réussi : ${card.name} ajoutée à la collection.`,
          lastFeedback: createFeedback('card', 'Carte échangée !', `${card.name}${artifactMessage}`, { cards: 1 }),
        })
      },

      claimAlbumReward: (albumId) => {
        const state = syncGameSystems(get(), Date.now())

        if (!isAlbumCompleted(state.cards, albumId) || state.claimedAlbumRewards.includes(albumId)) {
          set({
            ...state,
            statusMessage: 'Album non réclamable pour le moment.',
            lastFeedback: createFeedback('warning', 'Album incomplet', 'Trouve toutes les cartes de cet album.'),
          })
          return
        }

        const rewardMultiplier = getAlbumRewardMultiplier(albumId)
        const randomChestsGained = 3 * rewardMultiplier
        const randomPotionsGained = Math.min(5, 5 * rewardMultiplier)
        const albumReward: GameReward = {
          spins: 750 * rewardMultiplier,
          coins: scaleCoinsByVillage(90_000 * rewardMultiplier, state.villageLevel),
        }
        let rewardState = applyGameReward(
          {
            ...state,
            claimedAlbumRewards: [...state.claimedAlbumRewards, albumId],
            potions: addRandomPotions(state.potions, randomPotionsGained),
            chests: addRandomChests(state.chests, randomChestsGained, state.prestige, state.artifacts),
          },
          albumReward,
        )
        const grimoireDrop = tryGrantArtifact(rewardState, 'duplicates-grimoire', 0.35)
        rewardState = grimoireDrop.state
        const destinyDrop = tryGrantArtifact(rewardState, 'destiny-card', 0.25)
        rewardState = destinyDrop.state
        const artifactMessage = `${grimoireDrop.message}${destinyDrop.message}`

        set({
          ...rewardState,
          statusMessage: `Album complété : ${getRewardLabel(albumReward)}, +${randomChestsGained} coffres aléatoires, +${randomPotionsGained} potions aléatoires.${artifactMessage}`,
          lastFeedback: createFeedback(
            'card',
            'Album complété !',
            `${getRewardLabel(albumReward)}, +${randomChestsGained} coffres aléatoires, +${randomPotionsGained} potions aléatoires.${artifactMessage}`,
            albumReward,
          ),
        })
      },

      claimAchievement: (achievementId) => {
        const state = syncGameSystems(get(), Date.now())
        const achievement = getAchievementById(achievementId)

        if (!achievement) {
          set({
            ...state,
            statusMessage: 'Succès introuvable.',
            lastFeedback: createFeedback('warning', 'Succès inconnu', 'Cette récompense n’existe pas.'),
          })
          return
        }

        const progress = state.achievementStats[achievement.category]
        const alreadyClaimed = state.claimedAchievements.includes(achievementId)

        if (progress < achievement.target || alreadyClaimed) {
          set({
            ...state,
            statusMessage: 'Succès non réclamable pour le moment.',
            lastFeedback: createFeedback('warning', 'Succès verrouillé', 'Continue à progresser pour le débloquer.'),
          })
          return
        }

        const reward = resolveVillageScaledReward(achievement.reward, state.villageLevel)
        const rewardState = applyGameReward(
          {
            ...state,
            claimedAchievements: [...state.claimedAchievements, achievementId],
          },
          reward,
        )

        set({
          ...rewardState,
          statusMessage: `Succès réclamé : ${achievement.title}. ${getRewardLabel(reward)}.`,
          lastFeedback: createFeedback(
            'event',
            'Succès débloqué !',
            `${achievement.title} : ${getRewardLabel(reward)}`,
            reward,
          ),
        })
      },

      claimAllAchievements: () => {
        const state = syncGameSystems(get(), Date.now())
        const readyAchievements = getAchievements().filter(
         (achievement) =>
            state.achievementStats[achievement.category] >= achievement.target &&
            !state.claimedAchievements.includes(achievement.id),
        )

        if (readyAchievements.length === 0) {
          set({
            ...state,
            statusMessage: 'Aucun succès à réclamer pour le moment.',
            lastFeedback: createFeedback('warning', 'Aucun succès prêt', 'Continue à progresser pour débloquer des récompenses.'),
          })
          return
        }

        const reward = mergeRewards(
          readyAchievements.map((achievement) => resolveVillageScaledReward(achievement.reward, state.villageLevel)),
        )
        const rewardState = applyGameReward(
          {
            ...state,
            claimedAchievements: [
              ...state.claimedAchievements,
              ...readyAchievements.map((achievement) => achievement.id),
            ],
          },
          reward,
        )

        set({
          ...rewardState,
          statusMessage: `${readyAchievements.length} succès réclamés : ${getRewardLabel(reward)}.`,
          lastFeedback: createFeedback(
            'event',
            'Succès réclamés !',
            `${readyAchievements.length} récompense${readyAchievements.length > 1 ? 's' : ''} cumulée${
              readyAchievements.length > 1 ? 's' : ''
            } : ${getRewardLabel(reward)}`,
            reward,
          ),
        })
      },

      resetSave: () => {
        globalThis.localStorage.removeItem(SAVED_DAILY_MISSIONS_DATE_KEY)
        globalThis.localStorage.removeItem(SAVED_WEEKLY_MISSIONS_KEY)
        set(createInitialState())
      },
    }),
    {
      name: 'spin-kingdom-solo-save',
      version: 10,
      merge: mergePersistedState,
    },
  ),
)
