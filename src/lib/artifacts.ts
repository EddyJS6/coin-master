import type { ArtifactFragments, ArtifactId, ArtifactState, ChestRarity, GameReward, RewardResult } from '../types'
import { scaleCoinsByVillage } from './economy'

export const ARTIFACT_MAX_LEVEL = 20

export interface ArtifactDefinition {
  id: ArtifactId
  name: string
  icon: string
  tone: string
  maxLevel: number
  obtain: string
  effect: string
  effectLabel: (level: number) => string
}

export const artifactDefinitions: ArtifactDefinition[] = [
  {
    id: 'first-king-crown',
    name: 'Couronne du Premier Roi',
    icon: '\u{1f451}',
    tone: 'artifact-gold',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Jackpot de la Roue du Roi.',
    effect: 'Augmente tous les gains d or.',
    effectLabel: (level) => `+${level}% or`,
  },
  {
    id: 'lost-isles-compass',
    name: 'Boussole des Iles Perdues',
    icon: '\u{1f9ed}',
    tone: 'artifact-sky',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Boss pirates et coffres legendaires.',
    effect: 'Ameliore la rarete des coffres aleatoires.',
    effectLabel: (level) => `+${level * 2}% amelioration coffre`,
  },
  {
    id: 'titans-hammer',
    name: 'Marteau des Titans',
    icon: '\u2692\ufe0f',
    tone: 'artifact-forge',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Evenement Forge des Titans.',
    effect: 'Reduit le cout des constructions.',
    effectLabel: (level) => `-${Math.min(20, level)}% couts batiments`,
  },
  {
    id: 'recharge-hourglass',
    name: 'Sablier de Recharge',
    icon: '\u23f3',
    tone: 'artifact-blue',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Quetes hebdomadaires.',
    effect: 'Accelere la regeneration naturelle des tours.',
    effectLabel: (level) => `-${Math.min(20, level)}% temps regen`,
  },
  {
    id: 'world-tree-seed',
    name: 'Graine de l Arbre-Monde',
    icon: '\u{1f331}',
    tone: 'artifact-green',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Recoltes rares de l arbre royal.',
    effect: 'Augmente les recompenses de l arbre royal.',
    effectLabel: (level) => `+${level * 3}% arbre`,
  },
  {
    id: 'infinite-crystal-shard',
    name: 'Eclat du Cristal Infini',
    icon: '\u{1f48e}',
    tone: 'artifact-crystal',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Boss cosmiques des villages 90+.',
    effect: 'Augmente les degats contre les boss.',
    effectLabel: (level) => `+${level}% degats boss`,
  },
  {
    id: 'gromm-scythe',
    name: 'Faux de Gromm',
    icon: '\u2694\ufe0f',
    tone: 'artifact-harvest',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Palier final du Festival des recoltes.',
    effect: 'Augmente les points des evenements jauge.',
    effectLabel: (level) => `+${level * 5}% points jauge`,
  },
  {
    id: 'duplicates-grimoire',
    name: 'Grimoire des Doublons',
    icon: '\u{1f4d5}',
    tone: 'artifact-violet',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Echanges de cartes et collections terminees.',
    effect: 'Augmente la poussiere gagnee par les doublons.',
    effectLabel: (level) => `+${level * 5}% poussiere`,
  },
  {
    id: 'ancient-chest-key',
    name: 'Cle du Coffre Ancien',
    icon: '\u{1f5dd}\ufe0f',
    tone: 'artifact-coral',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Ouverture de coffres.',
    effect: 'Ajoute une chance de recompense bonus dans les coffres.',
    effectLabel: (level) => `+${level * 2}% bonus coffre`,
  },
  {
    id: 'cracked-royal-token',
    name: 'Jeton Royal Fendu',
    icon: '\u{1fa99}',
    tone: 'artifact-amber',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Roue du Roi hors jackpot.',
    effect: 'Ajoute parfois de la progression vers le prochain jeton du Roi.',
    effectLabel: (level) => `+${level}% chance progression jeton`,
  },
  {
    id: 'war-banner',
    name: 'Etendard de Guerre',
    icon: '\u{1f6e1}\ufe0f',
    tone: 'artifact-red',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Attaques, raids et boss militaires.',
    effect: 'Augmente les gains d attaque et de raid.',
    effectLabel: (level) => `+${level * 3}% attaques/raids`,
  },
  {
    id: 'guardian-shield',
    name: 'Bouclier du Gardien',
    icon: '\u{1f6e1}\ufe0f',
    tone: 'artifact-sky',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Bombes bloquees par un bouclier et quetes hebdomadaires.',
    effect: 'Chance de ne pas consommer le bouclier qui bloque une bombe.',
    effectLabel: (level) => `${Math.min(50, Math.round(level * 2.5))}% sauvegarde bouclier`,
  },
  {
    id: 'destiny-card',
    name: 'Carte du Destin',
    icon: '\u{1f3b4}',
    tone: 'artifact-violet',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Collections terminees et jetons d echange.',
    effect: 'Augmente la chance qu une carte tiree soit nouvelle.',
    effectLabel: (level) => `+${level * 2}% carte manquante`,
  },
  {
    id: 'red-dragon-flame',
    name: 'Flamme du Dragon Rouge',
    icon: '\u{1f525}',
    tone: 'artifact-forge',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Boss volcaniques et explosions de triple bombe.',
    effect: 'Chance de reduire une triple bombe a un seul batiment.',
    effectLabel: (level) => `${level * 2}% reduction triple bombe`,
  },
  {
    id: 'festival-medallion',
    name: 'Medaillon des Festivals',
    icon: '\u{1f3c5}',
    tone: 'artifact-gold',
    maxLevel: ARTIFACT_MAX_LEVEL,
    obtain: 'Paliers avances des evenements.',
    effect: 'Ajoute un bonus tous les 10 paliers d evenement reclames.',
    effectLabel: (level) => `bonus +${1 + Math.floor(level / 5)} coffre`,
  },
]

export function createInitialArtifacts(): ArtifactState {
  return artifactDefinitions.reduce<ArtifactState>((state, artifact) => {
    state[artifact.id] = 0
    return state
  }, {} as ArtifactState)
}

export function createInitialArtifactFragments(): ArtifactFragments {
  return artifactDefinitions.reduce<ArtifactFragments>((state, artifact) => {
    state[artifact.id] = 0
    return state
  }, {} as ArtifactFragments)
}

export function normalizeArtifacts(artifacts: Partial<ArtifactState> | undefined): ArtifactState {
  const initial = createInitialArtifacts()

  return artifactDefinitions.reduce<ArtifactState>((state, artifact) => {
    state[artifact.id] = Math.max(0, Math.min(artifact.maxLevel, artifacts?.[artifact.id] ?? 0))
    return state
  }, initial)
}

export function normalizeArtifactFragments(fragments: Partial<ArtifactFragments> | undefined): ArtifactFragments {
  const initial = createInitialArtifactFragments()

  return artifactDefinitions.reduce<ArtifactFragments>((state, artifact) => {
    state[artifact.id] = Math.max(0, Math.floor(fragments?.[artifact.id] ?? 0))
    return state
  }, initial)
}

export function getArtifactDefinition(artifactId: ArtifactId): ArtifactDefinition {
  return artifactDefinitions.find((artifact) => artifact.id === artifactId) ?? artifactDefinitions[0]
}

export function getArtifactForgeCost(artifacts: ArtifactState, artifactId: ArtifactId): number {
  const definition = getArtifactDefinition(artifactId)
  const currentLevel = getArtifactLevel(artifacts, artifactId)

  if (currentLevel >= definition.maxLevel) {
    return 0
  }

  return Math.ceil(22 + Math.pow(currentLevel + 1, 1.42) * 9 + currentLevel * 5)
}

export function addArtifactFragments(
  fragments: ArtifactFragments,
  artifactId: ArtifactId,
  amount: number,
): ArtifactFragments {
  return {
    ...fragments,
    [artifactId]: Math.max(0, Math.floor((fragments[artifactId] ?? 0) + amount)),
  }
}

export function addRandomArtifactFragments(
  fragments: ArtifactFragments,
  amount: number,
): { fragments: ArtifactFragments; gained: Partial<ArtifactFragments> } {
  const nextFragments = { ...fragments }
  const gained: Partial<ArtifactFragments> = {}
  const cappedAmount = Math.max(0, Math.floor(amount))

  for (let index = 0; index < cappedAmount; index += 1) {
    const artifact = artifactDefinitions[Math.floor(Math.random() * artifactDefinitions.length)]
    nextFragments[artifact.id] += 1
    gained[artifact.id] = (gained[artifact.id] ?? 0) + 1
  }

  return { fragments: nextFragments, gained }
}

export function getArtifactFragmentsLabel(gained: Partial<ArtifactFragments>): string {
  return Object.entries(gained)
    .filter(([, amount]) => (amount ?? 0) > 0)
    .map(([artifactId, amount]) => {
      const artifact = getArtifactDefinition(artifactId as ArtifactId)
      return `+${amount} fragment${amount && amount > 1 ? 's' : ''} ${artifact.name}`
    })
    .join(', ')
}

export function getArtifactLevel(artifacts: ArtifactState, artifactId: ArtifactId): number {
  return artifacts[artifactId] ?? 0
}

export function addArtifactLevel(
  artifacts: ArtifactState,
  artifactId: ArtifactId,
): { artifacts: ArtifactState; gained: boolean; level: number } {
  const definition = getArtifactDefinition(artifactId)
  const currentLevel = getArtifactLevel(artifacts, artifactId)

  if (currentLevel >= definition.maxLevel) {
    return { artifacts, gained: false, level: currentLevel }
  }

  const nextLevel = currentLevel + 1

  return {
    artifacts: {
      ...artifacts,
      [artifactId]: nextLevel,
    },
    gained: true,
    level: nextLevel,
  }
}

export function rollArtifactDrop(
  artifacts: ArtifactState,
  artifactId: ArtifactId,
  chance: number,
): { artifacts: ArtifactState; message: string } {
  if (chance < 1 && Math.random() >= chance) {
    return { artifacts, message: '' }
  }

  const result = addArtifactLevel(artifacts, artifactId)

  if (!result.gained) {
    return { artifacts, message: '' }
  }

  const definition = getArtifactDefinition(artifactId)

  return {
    artifacts: result.artifacts,
    message: ` Artefact obtenu : ${definition.name} niv. ${result.level}.`,
  }
}

export function getArtifactCoinMultiplier(artifacts: ArtifactState): number {
  return 1 + getArtifactLevel(artifacts, 'first-king-crown') * 0.01
}

export function getArtifactChestUpgradeChance(artifacts: ArtifactState): number {
  return getArtifactLevel(artifacts, 'lost-isles-compass') * 0.02
}

export function getArtifactBuildingCostMultiplier(artifacts: ArtifactState): number {
  return Math.max(0.8, 1 - getArtifactLevel(artifacts, 'titans-hammer') * 0.01)
}

export function getArtifactSpinRegenMultiplier(artifacts: ArtifactState): number {
  return Math.max(0.8, 1 - getArtifactLevel(artifacts, 'recharge-hourglass') * 0.01)
}

export function getArtifactTreeRewardMultiplier(artifacts: ArtifactState): number {
  return 1 + getArtifactLevel(artifacts, 'world-tree-seed') * 0.03
}

export function getArtifactBossDamageMultiplier(artifacts: ArtifactState): number {
  return 1 + getArtifactLevel(artifacts, 'infinite-crystal-shard') * 0.01
}

export function getArtifactMachineEventPointMultiplier(artifacts: ArtifactState): number {
  return 1 + getArtifactLevel(artifacts, 'gromm-scythe') * 0.05
}

export function getArtifactStarDustMultiplier(artifacts: ArtifactState): number {
  return 1 + getArtifactLevel(artifacts, 'duplicates-grimoire') * 0.05
}

export function getArtifactChestBonusChance(artifacts: ArtifactState): number {
  return getArtifactLevel(artifacts, 'ancient-chest-key') * 0.02
}

export function getArtifactKingTokenProgressBonus(spinCost: number, artifacts: ArtifactState): number {
  const level = getArtifactLevel(artifacts, 'cracked-royal-token')

  if (level <= 0 || Math.random() >= level * 0.01) {
    return spinCost
  }

  return spinCost + 500
}

export function applyArtifactNpcReward(reward: RewardResult, artifacts: ArtifactState): RewardResult {
  if (!reward.npcEvent || reward.coins <= 0) {
    return reward
  }

  const multiplier = 1 + getArtifactLevel(artifacts, 'war-banner') * 0.03

  if (multiplier <= 1) {
    return reward
  }

  return {
    ...reward,
    coins: Math.floor(reward.coins * multiplier),
  }
}

export function getArtifactShieldSaveChance(artifacts: ArtifactState): number {
  return Math.min(0.5, getArtifactLevel(artifacts, 'guardian-shield') * 0.025)
}

export function getArtifactNewCardChance(artifacts: ArtifactState): number {
  return Math.min(0.4, getArtifactLevel(artifacts, 'destiny-card') * 0.02)
}

export function getArtifactBombMitigationChance(artifacts: ArtifactState): number {
  return getArtifactLevel(artifacts, 'red-dragon-flame') * 0.02
}

export function getArtifactEventBonusReward(artifacts: ArtifactState): GameReward {
  const level = getArtifactLevel(artifacts, 'festival-medallion')

  if (level <= 0) {
    return {}
  }

  return {
    randomChests: 1 + Math.floor(level / 5),
    kingTokens: level >= 10 ? 1 : undefined,
  }
}

export function rollArtifactChestRarity(baseRarity: ChestRarity, artifacts: ArtifactState): ChestRarity {
  if (Math.random() >= getArtifactChestUpgradeChance(artifacts)) {
    return baseRarity
  }

  if (baseRarity === 'common') {
    return 'rare'
  }

  if (baseRarity === 'rare') {
    return 'epic'
  }

  if (baseRarity === 'epic') {
    return 'legendary'
  }

  return 'mythic'
}

export function rollArtifactChestBonus(artifacts: ArtifactState, villageLevel: number): GameReward {
  if (Math.random() >= getArtifactChestBonusChance(artifacts)) {
    return {}
  }

  const roll = Math.random()

  if (roll < 0.34) {
    return { coins: scaleCoinsByVillage(50_000, villageLevel) }
  }

  if (roll < 0.67) {
    return { spins: 150 }
  }

  return { cards: 3 }
}
