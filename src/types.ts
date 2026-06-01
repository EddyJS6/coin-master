export type SlotSymbol =
  | 'coin'
  | 'bag'
  | 'hammer'
  | 'shovel'
  | 'shield'
  | 'card'
  | 'lightning'
  | 'bomb'
  | 'boss'
  | 'anvil'
  | 'wheat'
  | 'dart'

export type MachineMultiplier =
  | 1
  | 2
  | 3
  | 5
  | 10
  | 20
  | 50
  | 100
  | 200
  | 500
  | 1000
  | 2000
  | 5000
  | 10000
  | 20000
  | 50000
  | 100000

export type PotionId = 'greed' | 'warrior' | 'recharge' | 'architect'

export type PotionInventory = Record<PotionId, number>
export type ActivePotions = Record<PotionId, number | null>
export type PotionPurchaseCounts = Record<PotionId, number>

export interface PotionDefinition {
  id: PotionId
  name: string
  shortName: string
  description: string
  icon: string
  tone: string
  baseCost: number
}

export interface PotionEffects {
  coinChanceBonus: number
  bagChanceBonus: number
  attackRaidChanceBonus: number
  energyChanceBonus: number
  buildingCostDiscount: number
}

export type BuildingId = 'house' | 'tower' | 'market' | 'statue' | 'wall'

export type VillageThemeId =
  | 'royal-meadow'
  | 'pirate-port'
  | 'mystic-forest'
  | 'giant-mountain'
  | 'golden-desert'
  | 'ancient-temple'
  | 'frozen-kingdom'
  | 'cloud-city'
  | 'witch-marsh'
  | 'dragon-fortress'
  | 'volcanic-island'
  | 'lost-jungle'
  | 'viking-village'
  | 'merchant-oasis'
  | 'dwarf-mine'
  | 'mushroom-kingdom'
  | 'haunted-cemetery'
  | 'mechanical-city'
  | 'moon-palace'
  | 'crystal-dimension'
  | 'abyss-kingdom'
  | 'mage-tower'
  | 'sky-archipelago'
  | 'sun-empire'
  | 'shadow-castle'
  | 'atlantean-ruins'
  | 'magic-carnival'
  | 'titan-forge'
  | 'eternal-garden'
  | 'cosmic-throne'
  | 'harvest-hamlet'
  | 'singing-wheat-valley'
  | 'royal-barn'
  | 'seasons-market'
  | 'farmer-king-estate'
  | 'raider-port'
  | 'skull-island'
  | 'kraken-bay'
  | 'corsair-fort'
  | 'tide-citadel'
  | 'firefly-glade'
  | 'mushroom-woods'
  | 'ancient-roots'
  | 'sylvan-sanctuary'
  | 'world-tree-throne'
  | 'ember-camp'
  | 'magma-mines'
  | 'titan-forge-stronghold'
  | 'ancient-fire-temple'
  | 'red-dragon-fortress'
  | 'cloud-islet'
  | 'balloon-port'
  | 'hanging-garden'
  | 'winds-temple'
  | 'aurora-palace'
  | 'stellar-outpost'
  | 'comet-mine'
  | 'portal-temple'
  | 'constellation-garden'
  | 'infinite-crystal-throne'
  | 'arcane-academy'
  | 'rune-library'
  | 'mage-observatory'
  | 'grand-spell-tower'
  | 'mana-citadel'
  | 'pearl-reef'
  | 'coral-garden'
  | 'siren-palace'
  | 'abyssal-trench'
  | 'tide-throne'
  | 'mechanical-station'
  | 'automaton-district'
  | 'clockwork-factory'
  | 'ether-laboratory'
  | 'chronicle-metropolis'
  | 'nomad-steppe'
  | 'banner-camp'
  | 'griffin-canyon'
  | 'rider-bastion'
  | 'horizon-crown'
  | 'alchemist-greenhouse'
  | 'lunar-distillery'
  | 'vial-garden'
  | 'elixir-temple'
  | 'transmutation-palace'
  | 'mirror-city'
  | 'prism-gallery'
  | 'reflection-theater'
  | 'glass-labyrinth'
  | 'mirage-palace'
  | 'polar-camp'
  | 'aurora-fjord'
  | 'black-ice-fort'
  | 'blizzard-temple'
  | 'boreal-crown'
  | 'void-dock'
  | 'kings-nebula'
  | 'star-forge'
  | 'infinity-gate'
  | 'royal-empyrean'
  | 'sunken-star-harbor'
  | 'leviathan-reef'
  | 'pearl-oracle-temple'
  | 'moon-tide-palace'
  | 'abyss-crown-citadel'
  | 'scarlet-bamboo-grove'
  | 'jade-pagoda'
  | 'lantern-river-market'
  | 'dragon-koi-sanctuary'
  | 'celestial-jade-throne'
  | 'opal-sand-caravan'
  | 'glass-dune-bazaar'
  | 'sphinx-clock-temple'
  | 'mirage-obelisk'
  | 'solar-scarab-palace'
  | 'nebula-railway'
  | 'quantum-hangar'
  | 'comet-orchestra'
  | 'starship-garden'
  | 'galactic-royal-core'
  | 'dream-lily-pond'
  | 'moon-butterfly-grove'
  | 'sleeping-orchid-village'
  | 'crystal-lotus-temple'
  | 'dream-queen-palace'
  | 'ember-orchard'
  | 'ash-wind-market'
  | 'phoenix-hatchery'
  | 'sunfire-obelisk'
  | 'phoenix-throne'
  | 'silver-canal-district'
  | 'mask-maker-alley'
  | 'velvet-opera-house'
  | 'glass-gondola-port'
  | 'carnival-duke-palace'
  | 'thunder-steppe'
  | 'storm-totem-camp'
  | 'sky-bison-ranch'
  | 'cloud-drum-sanctuary'
  | 'storm-chief-crown'
  | 'honey-gold-hamlet'
  | 'amber-bee-garden'
  | 'nectar-fountain'
  | 'wax-tower'
  | 'queen-bee-citadel'
  | 'void-rose-field'
  | 'eclipse-monastery'
  | 'black-star-archive'
  | 'last-orbit-gate'
  | 'eternal-void-throne'

export interface VillageTheme {
  id: VillageThemeId
  level: number
  name: string
  subtitle: string
  icon: string
}

export type CardRarity = 'common' | 'rare' | 'epic' | 'legendary'
export type ChestRarity = CardRarity | 'mythic'
export type AlbumId =
  | 'royal-meadow'
  | 'pirates-treasures'
  | 'mystic-forest'
  | 'dragons-mountains'
  | 'astral-world'
  | 'royal-harvests'
  | 'cursed-seas'
  | 'enchanted-forest'
  | 'volcanic-kingdom'
  | 'cosmic-skies'
  | 'arcane-order'
  | 'abyssal-pearls'
  | 'clockwork-age'
  | 'nomad-legends'
  | 'mirror-kingdom'
  | 'infinite-empyrean'
  | 'celestial-crowns'
  | 'forbidden-relics'
  | 'eternal-beasts'
  | 'divine-machines'
  | 'cosmic-sovereigns'
  | 'sunken-oracles'
  | 'thunder-forge'
  | 'lotus-dynasty'
  | 'nebula-circus'
  | 'onyx-court'
  | 'sakura-spirits'
  | 'desert-mirages'
  | 'frost-guardians'
  | 'royal-masquerade'
  | 'starship-guild'
  | 'crimson-reef'
  | 'clockwork-menagerie'
  | 'emerald-wilds'
  | 'astral-opera'
export type CardId = string

export type CardCollection = Record<CardId, number>
export type ChestInventory = Record<ChestRarity, number>
export type BuildingLevels = Record<BuildingId, number>

export type BossId =
  | 'goblin-king'
  | 'golden-kraken'
  | 'mine-dragon'
  | 'moon-witch'
  | 'crystal-golem'
  | 'cosmic-emperor'
  | 'gromm-harvester'
  | 'raskal-darkbeard'
  | 'sylvarok-roots'
  | 'ignivar-red-dragon'
  | 'auralis-storm-queen'
  | 'zorath-astral-emperor'
  | 'archimandrite-velkan'
  | 'thalassa-pearl-queen'
  | 'horologos-prime'
  | 'kharuun-horizon-lord'
  | 'meridiane-alchemist'
  | 'specularis-mirror-king'
  | 'boreak-frost-crown'
  | 'aetherion-empyrean'
  | 'abyssal-regent'
  | 'celestial-jade-emperor'
  | 'solar-scarab-pharaoh'
  | 'galactic-core-sovereign'
  | 'oneira-dream-queen'
  | 'pyrrhos-phoenix'
  | 'bellamorte-carnival-duke'
  | 'taranok-storm-chief'
  | 'melissara-hive-queen'
  | 'nyxarion-void-king'

export type BossHpById = Partial<Record<BossId, number>>

export interface BossDefinition {
  id: BossId
  villageLevel: number
  name: string
  title: string
  icon: string
  backdropClass: string
  maxHp: number
}

export type AchievementCategory =
  | 'spins'
  | 'attacks'
  | 'raids'
  | 'constructions'
  | 'coins'
  | 'cards'
  | 'chests'
  | 'potions'
  | 'shields'
  | 'bombs'
  | 'treeHarvests'

export type AchievementStats = Record<AchievementCategory, number>

export interface AchievementDefinition {
  id: string
  category: AchievementCategory
  tier: number
  title: string
  description: string
  target: number
  reward: GameReward
}

export type MachineEventId = 'harvest-festival' | 'forge-titans'

export interface MachineEventMilestone {
  level: number
  points: number
  reward: GameReward
}

export interface ActiveMachineEvent {
  id: string
  eventId: MachineEventId
  name: string
  startedAt: number
  endsAt: number
  points: number
  claimedMilestones: number[]
  claimedMilestoneLevels?: number[]
  lastGain?: {
    points: number
    wheatCount: number
    createdAt: number
  }
}

export type MiniGameId = 'happy-balloons' | 'gem-mine'

export interface MiniGameBalloon {
  id: string
  reward: GameReward
  isJackpot: boolean
  popped: boolean
}

export interface ActiveMiniGame {
  id: string
  eventId: MiniGameId
  name: string
  startedAt: number
  endsAt: number
  level: number
  freeDarts: number
  bonusDarts: number
  spinDartProgress: number
  lastFreeDartAt: number
  balloons: MiniGameBalloon[]
  completed: boolean
  lastGain?: {
    darts: number
    spins: number
    createdAt: number
  }
}

export type FlashEventId =
  | 'village-low-cost'
  | 'generous-chests'
  | 'quick-recharge'
  | 'cresus'
  | 'growth'

export interface ActiveFlashEvent {
  id: string
  eventId: FlashEventId
  name: string
  description: string
  icon: string
  startedAt: number
  endsAt: number
}

export interface RoyalTreeState {
  level: number
  lastClaimAt: number
  lastClaim?: {
    reward: GameReward
    hours: number
    createdAt: number
  }
}

export interface DailyRewardState {
  day: number
  lastClaimDate: string | null
}

export type PrestigeTalentId =
  | 'royalTreasury'
  | 'masterBuilder'
  | 'starEngine'
  | 'luckyVaults'
  | 'eventAura'
  | 'ancientRoots'

export type PrestigeTalents = Record<PrestigeTalentId, number>

export type ArtifactId =
  | 'first-king-crown'
  | 'lost-isles-compass'
  | 'titans-hammer'
  | 'recharge-hourglass'
  | 'world-tree-seed'
  | 'infinite-crystal-shard'
  | 'gromm-scythe'
  | 'duplicates-grimoire'
  | 'ancient-chest-key'
  | 'cracked-royal-token'
  | 'war-banner'
  | 'guardian-shield'
  | 'destiny-card'
  | 'red-dragon-flame'
  | 'festival-medallion'

export type ArtifactState = Record<ArtifactId, number>
export type ArtifactFragments = Record<ArtifactId, number>

export interface PrestigeState {
  level: number
  points: number
  totalPoints: number
  highestVillageLevel: number
  talents: PrestigeTalents
  claimedMajorMilestones: number[]
  lastPrestigeAt?: number
  lastGain?: {
    points: number
    villageLevel: number
    createdAt: number
  }
}

export type DailyMissionType =
  | 'spins'
  | 'coins'
  | 'building-upgrades'
  | 'cards'
  | 'raids'
  | 'attacks'
  | 'shield-used'
  | 'village-complete'
  | 'chests'
  | 'potions'
  | 'shields'
  | 'bombs'
  | 'tree-harvests'
  | 'boss-defeats'
  | 'wheel-spins'
  | 'king-wheel-spins'

export type RewardKind =
  | 'spins'
  | 'coins'
  | 'shield'
  | 'card'
  | 'simpleChest'
  | 'randomChest'
  | 'randomPotion'
  | 'kingToken'
  | 'cardExchangeToken'
  | 'artifactFragments'

export interface GameReward {
  coins?: number
  coinsPerVillageLevel?: number
  spins?: number
  shields?: number
  kingTokens?: number
  cardExchangeTokens?: number
  cards?: number
  guaranteedCards?: Partial<Record<CardRarity, number>>
  simpleChests?: number
  chests?: Partial<ChestInventory>
  randomChests?: number
  randomPotions?: number
  artifactFragments?: number
}

export interface DailyMission {
  id: string
  label: string
  type: DailyMissionType
  target: number
  progress: number
  reward: {
    type: RewardKind
    amount: number
  }
  completed: boolean
  claimed: boolean
}

export type ChapterObjectiveType =
  | 'spins'
  | 'building-upgrades'
  | 'village-complete'
  | 'boss-defeats'
  | 'cards'
  | 'chests'
  | 'attacks'
  | 'raids'

export interface ChapterQuestObjective {
  id: string
  type: ChapterObjectiveType
  label: string
  target: number
}

export interface ChapterQuestDefinition {
  id: string
  startVillage: number
  endVillage: number
  title: string
  subtitle: string
  narration: string
  icon: string
  skinClass: string
  objectives: ChapterQuestObjective[]
  reward: GameReward
}

export interface ChapterQuestState {
  progressByChapter: Record<string, Record<string, number>>
  claimedChapterIds: string[]
}

export type EventId = 'spin-rush' | 'raid-rider' | 'attack-madness' | 'village-builder' | 'boss-hunter'

export interface ActiveEvent {
  id: string
  eventId: EventId
  name: string
  startedAt: number
  endsAt: number
  points: number
  claimedMilestones: number[]
}

export interface EventMilestone {
  points: number
  reward: GameReward
}

export type RewardWheelPrizeId =
  | 'small-coins'
  | 'big-coins'
  | 'small-spins'
  | 'big-spins'
  | 'potions'
  | 'chests'
  | 'cards'
  | 'jackpot'

export interface RewardWheelState {
  level: number
  claimedPrizeIds: RewardWheelPrizeId[]
  lastSpinAt: number | null
  lastResult?: {
    prizeId: RewardWheelPrizeId
    level: number
    reward: GameReward
    createdAt: number
  }
}

export type KingWheelPrizeId =
  | 'royal-coins'
  | 'king-treasury'
  | 'royal-spins'
  | 'king-spins'
  | 'royal-chests'
  | 'crown-vault'
  | 'jackpot'

export interface KingWheelState {
  level: number
  claimedPrizeIds: KingWheelPrizeId[]
  lastResult?: {
    prizeId: KingWheelPrizeId
    level: number
    reward: GameReward
    createdAt: number
  }
}

export type SeasonId = 'ancient-relics' | 'stellar-carnival'

export interface SeasonState {
  id: string
  seasonId: SeasonId
  startedAt: number
  endsAt: number
  points: number
  claimedTiers: number[]
}

export type FeedbackKind =
  | 'spin'
  | 'reward'
  | 'card'
  | 'attack'
  | 'raid'
  | 'upgrade'
  | 'village'
  | 'daily'
  | 'chest'
  | 'event'
  | 'minigame'
  | 'wheel'
  | 'shield'
  | 'potion'
  | 'shop'
  | 'boss'
  | 'bomb'
  | 'tree'
  | 'prestige'
  | 'artifact'
  | 'season'
  | 'chapter'
  | 'warning'

export interface FeedbackEvent {
  id: number
  kind: FeedbackKind
  title: string
  message: string
  rewards?: GameReward
}

export interface RewardResult {
  coins: number
  spins: number
  shields: number
  cardId?: CardId
  cardCount?: number
  npcEvent?: 'attack' | 'raid'
  message: string
}

export interface BombEffect {
  kind: 'single-building' | 'village' | 'shielded'
  buildingId?: BuildingId
}

export interface SpinResult {
  symbols: [SlotSymbol, SlotSymbol, SlotSymbol]
  reward: RewardResult
  bombEffect?: BombEffect
  createdAt: number
}
