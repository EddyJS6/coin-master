import type {
  AchievementStats,
  ChapterObjectiveType,
  ChapterQuestDefinition,
  ChapterQuestState,
  DailyMissionType,
  GameReward,
} from '../types'
import { villageThemes } from './villages'

const chapterNames = [
  ['Prairies Royales', 'Le royaume apprend a transformer les premieres pieces en vraies fondations.', '\u{1f3f0}', 'machine-skin-royal'],
  ['Routes Anciennes', 'Les premieres regions ouvrent leurs portes et les tresors commencent a circuler.', '\u{1f5fa}\ufe0f', 'machine-skin-gold'],
  ['Glaces et Nuages', 'Le voyage quitte la terre ferme pour les hauteurs et les terres froides.', '\u2744\ufe0f', 'machine-skin-sky'],
  ['Machines Lunaires', 'Les engrenages, la lune et le cristal donnent un nouveau rythme aux rouleaux.', '\u2699\ufe0f', 'machine-skin-crystal'],
  ['Abysses et Arcanes', 'Sous les vagues et dans les tours, les runes anciennes guident le chapitre.', '\u{1f30a}', 'machine-skin-abyss'],
  ['Carnaval Titanesque', 'Fetes magiques, marteaux geants et jardins eternels ferment le premier grand arc.', '\u{1f3aa}', 'machine-skin-forge'],
  ['Moissons Royales', 'Les champs dores deviennent un empire de granges, de marches et de moulins.', '\u{1f33e}', 'machine-skin-harvest'],
  ['Mers Maudites', 'Les ports pirates, les epaves et les marees noires cachent le prochain jackpot.', '\u2693', 'machine-skin-pirate'],
  ['Foret Enchantee', 'Lucioles, racines et temples verts forment une route vivante jusqu au trone.', '\u{1f332}', 'machine-skin-forest'],
  ['Royaume Volcanique', 'La lave, les forges et les dragons imposent une machine plus brulante.', '\u{1f525}', 'machine-skin-fire'],
  ['Cites Celestes', 'Les ballons, les jardins suspendus et les vents blancs allongent le voyage.', '\u2601\ufe0f', 'machine-skin-sky'],
  ['Cosmos Cristallin', 'Portails, constellations et cristaux infinis tirent la machine vers les etoiles.', '\u{1f30c}', 'machine-skin-cosmic'],
  ['Ordre Arcanique', 'Academies, grimoires et mana transforment chaque spin en sort controle.', '\u{1fa84}', 'machine-skin-violet'],
  ['Perles Abyssales', 'La mer profonde revient, plus riche, plus sombre, plus royale.', '\u{1f9aa}', 'machine-skin-abyss'],
  ['Age Mecanique', 'Rails, automates et laboratoires font tourner les rouleaux comme une horloge.', '\u2699\ufe0f', 'machine-skin-brass'],
  ['Legendes Nomades', 'Les bannieres et les cavaliers traversent les steppes jusqu a l horizon.', '\u{1f3d5}\ufe0f', 'machine-skin-sunset'],
  ['Palais Alchimiques', 'Serres, elixirs et transmutation changent la valeur de chaque gain.', '\u{1f9ea}', 'machine-skin-alchemy'],
  ['Royaume des Miroirs', 'Les reflets et les prismes multiplient les chemins possibles.', '\u{1fa9e}', 'machine-skin-prism'],
  ['Couronne Boreale', 'Le froid royal cristallise les derniers mondes terrestres.', '\u2744\ufe0f', 'machine-skin-boreal'],
  ['Empyree Infini', 'Les quais du neant et les portes infinies ouvrent le ciel final.', '\u267e\ufe0f', 'machine-skin-cosmic'],
  ['101-105 Abysse', 'Les etoiles englouties et la couronne abyssale testent les royaumes avances.', '\u{1f30a}', 'machine-skin-abyss'],
  ['106-110 Jade', 'Pagodes, lanternes et jade celeste donnent un chapitre elegant et dangereux.', '\u{1f38b}', 'machine-skin-jade'],
  ['111-115 Sables Solaires', 'Les dunes de verre et le scarabee solaire imposent une economie brulante.', '\u2600\ufe0f', 'machine-skin-solar'],
  ['116-120 Noyau Galactique', 'Rails de nebuleuses, hangars quantiques et coeur galactique ferment la saga.', '\u{1f6f8}', 'machine-skin-galaxy'],
  ['121-125 Songes Floraux', 'Lys, papillons lunaires et palais des songes adoucissent la route avant le reve royal.', '\u{1fab7}', 'machine-skin-prism'],
  ['126-130 Renaissance Phoenix', 'Vergers de braise, obelisques solaires et phoenix imposent une ascension flamboyante.', '\u{1f985}', 'machine-skin-fire'],
  ['131-135 Mascarade des Canaux', 'Canaux d argent, opera et carnaval donnent au chapitre un gout de secret.', '\u{1f3ad}', 'machine-skin-prism'],
  ['136-140 Steppes d Orage', 'Totems, bisons celestes et tambours-nuages font gronder les rouleaux.', '\u26a1', 'machine-skin-sky'],
  ['141-145 Royaume du Miel', 'Ruches royales, nectar et tours de cire construisent une economie d ambre.', '\u{1f36f}', 'machine-skin-harvest'],
  ['146-150 Vide Eternel', 'Roses noires, archives interdites et derniere orbite ouvrent le trone final.', '\u267e\ufe0f', 'machine-skin-cosmic'],
]

export function createInitialChapterQuestState(): ChapterQuestState {
  return {
    progressByChapter: {},
    claimedChapterIds: [],
  }
}

export function normalizeChapterQuestState(state: ChapterQuestState | undefined): ChapterQuestState {
  return {
    progressByChapter: state?.progressByChapter ?? {},
    claimedChapterIds: [...new Set(state?.claimedChapterIds ?? [])],
  }
}

function getChapterIndex(villageLevel: number): number {
  const maxChapter = Math.ceil(villageThemes.length / 5)
  return Math.max(0, Math.min(maxChapter - 1, Math.floor((Math.max(1, villageLevel) - 1) / 5)))
}

function getChapterReward(chapterIndex: number): GameReward {
  const chapterLevel = chapterIndex + 1
  const chestReward =
    chapterLevel >= 23
      ? { mythic: 1 }
      : chapterLevel >= 17
        ? { legendary: 1 }
        : chapterLevel >= 9
          ? { epic: 1 }
          : chapterLevel >= 4
            ? { rare: 1 }
            : { common: 2 }

  return {
    coinsPerVillageLevel: Math.round((180_000 + chapterLevel ** 1.55 * 95_000) / 10_000) * 10_000,
    spins: 350 + chapterLevel * 90,
    cards: 4 + Math.floor(chapterLevel * 1.4),
    chests: chestReward,
    artifactFragments: 14 + chapterLevel * 4,
    kingTokens: chapterLevel % 5 === 0 ? 1 : undefined,
  }
}

export function getChapterQuestDefinition(villageLevel: number): ChapterQuestDefinition {
  const chapterIndex = getChapterIndex(villageLevel)
  const startVillage = chapterIndex * 5 + 1
  const endVillage = Math.min(startVillage + 4, villageThemes.length)
  const [name, narration, icon, skinClass] = chapterNames[chapterIndex] ?? chapterNames[chapterNames.length - 1]
  const spinTarget = Math.round((900 + startVillage * 42) / 50) * 50
  const cardTarget = 10 + Math.floor(chapterIndex * 1.8)
  const chestTarget = 3 + Math.floor(chapterIndex / 2)
  const sideObjective: ChapterObjectiveType = chapterIndex % 2 === 0 ? 'cards' : 'chests'
  const sideTarget = sideObjective === 'cards' ? cardTarget : chestTarget

  return {
    id: `chapter-${startVillage}-${endVillage}`,
    startVillage,
    endVillage,
    title: name,
    subtitle: `${startVillage}-${endVillage}`,
    narration,
    icon,
    skinClass,
    objectives: [
      {
        id: 'village-complete',
        type: 'village-complete',
        label: `Terminer les villages ${startVillage}-${endVillage}`,
        target: endVillage - startVillage + 1,
      },
      {
        id: 'building-upgrades',
        type: 'building-upgrades',
        label: 'Ameliorer les batiments du chapitre',
        target: 18,
      },
      {
        id: 'spins',
        type: 'spins',
        label: 'Faire tourner la machine du chapitre',
        target: spinTarget,
      },
      {
        id: sideObjective,
        type: sideObjective,
        label: sideObjective === 'cards' ? 'Trouver des cartes de chapitre' : 'Ouvrir des coffres de chapitre',
        target: sideTarget,
      },
      {
        id: 'boss-defeats',
        type: 'boss-defeats',
        label: `Vaincre le boss du village ${endVillage}`,
        target: 1,
      },
    ],
    reward: getChapterReward(chapterIndex),
  }
}

export function getChapterQuestDefinitions(): ChapterQuestDefinition[] {
  return Array.from({ length: Math.ceil(villageThemes.length / 5) }, (_, index) =>
    getChapterQuestDefinition(index * 5 + 1),
  )
}

export function getClaimableChapterQuestDefinitions(state: ChapterQuestState): ChapterQuestDefinition[] {
  return getChapterQuestDefinitions().filter(
    (definition) =>
      !state.claimedChapterIds.includes(definition.id) && isChapterQuestComplete(state, definition),
  )
}

export function getChapterProgress(
  state: ChapterQuestState,
  definition: ChapterQuestDefinition,
  objectiveId: string,
): number {
  return state.progressByChapter[definition.id]?.[objectiveId] ?? 0
}

export function isChapterQuestComplete(state: ChapterQuestState, definition: ChapterQuestDefinition): boolean {
  return definition.objectives.every(
    (objective) => getChapterProgress(state, definition, objective.id) >= objective.target,
  )
}

export function getChapterProgressIncrement(
  missionProgress: Partial<Record<DailyMissionType, number>>,
  achievementProgress: Partial<AchievementStats>,
): Partial<Record<ChapterObjectiveType, number>> {
  return {
    spins: Math.max(missionProgress.spins ?? 0, achievementProgress.spins ?? 0),
    'building-upgrades': Math.max(missionProgress['building-upgrades'] ?? 0, achievementProgress.constructions ?? 0),
    'village-complete': missionProgress['village-complete'] ?? 0,
    'boss-defeats': missionProgress['boss-defeats'] ?? 0,
    cards: Math.max(missionProgress.cards ?? 0, achievementProgress.cards ?? 0),
    chests: Math.max(missionProgress.chests ?? 0, achievementProgress.chests ?? 0),
    attacks: missionProgress.attacks ?? 0,
    raids: missionProgress.raids ?? 0,
  }
}

export function addChapterQuestProgress(
  state: ChapterQuestState,
  villageLevel: number,
  progress: Partial<Record<ChapterObjectiveType, number>>,
): ChapterQuestState {
  const definition = getChapterQuestDefinition(villageLevel)
  const currentProgress = state.progressByChapter[definition.id] ?? {}
  const nextProgress = { ...currentProgress }

  definition.objectives.forEach((objective) => {
    const increment = progress[objective.type] ?? 0

    if (increment <= 0) {
      return
    }

    nextProgress[objective.id] = Math.min(objective.target, (nextProgress[objective.id] ?? 0) + increment)
  })

  return {
    ...state,
    progressByChapter: {
      ...state.progressByChapter,
      [definition.id]: nextProgress,
    },
  }
}
