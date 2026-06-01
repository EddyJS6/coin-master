import type { BossDefinition, BossHpById, BossId, GameReward, MachineMultiplier, SlotSymbol } from '../types'
import { BUILDING_MAX_LEVEL, buildings, getBuildingCost } from './gameLogic'

export const bossDefinitions: BossDefinition[] = [
  {
    id: 'goblin-king',
    villageLevel: 5,
    name: 'Roi Gobelin',
    title: 'Couronne chapardeuse de la Prairie Royale',
    icon: '👑',
    backdropClass: 'boss-goblin',
    maxHp: 180,
  },
  {
    id: 'golden-kraken',
    villageLevel: 10,
    name: 'Kraken Doré',
    title: 'Terreur brillante des mers aux trésors',
    icon: '🐙',
    backdropClass: 'boss-kraken',
    maxHp: 430,
  },
  {
    id: 'mine-dragon',
    villageLevel: 15,
    name: 'Dragon des Mines',
    title: 'Gardien brûlant des filons anciens',
    icon: '🐲',
    backdropClass: 'boss-dragon',
    maxHp: 820,
  },
  {
    id: 'moon-witch',
    villageLevel: 20,
    name: 'Sorcière Lunaire',
    title: 'Maîtresse des sortilèges argentés',
    icon: '🌙',
    backdropClass: 'boss-witch',
    maxHp: 1320,
  },
  {
    id: 'crystal-golem',
    villageLevel: 25,
    name: 'Golem de Cristal',
    title: 'Rempart vivant de la Dimension Cristal',
    icon: '💎',
    backdropClass: 'boss-golem',
    maxHp: 1940,
  },
  {
    id: 'cosmic-emperor',
    villageLevel: 30,
    name: 'Empereur Cosmique',
    title: 'Dernier souverain du Trône Cosmique',
    icon: '🌌',
    backdropClass: 'boss-emperor',
    maxHp: 2700,
  },
  {
    id: 'gromm-harvester',
    villageLevel: 35,
    name: 'Gromm le Moissonneur',
    title: 'Boss des Terres Dorees',
    icon: '🌾',
    backdropClass: 'boss-harvester',
    maxHp: 3600,
  },
  {
    id: 'raskal-darkbeard',
    villageLevel: 40,
    name: 'Capitaine Raskal Barbe-Sombre',
    title: 'Boss des Mers Maudites',
    icon: '🏴‍☠️',
    backdropClass: 'boss-darkbeard',
    maxHp: 4700,
  },
  {
    id: 'sylvarok-roots',
    villageLevel: 45,
    name: 'Sylvarok, Gardien des Racines',
    title: 'Boss de la Foret Enchantee',
    icon: '🌳',
    backdropClass: 'boss-sylvarok',
    maxHp: 6000,
  },
  {
    id: 'ignivar-red-dragon',
    villageLevel: 50,
    name: 'Ignivar le Dragon Rouge',
    title: 'Boss du Royaume Volcanique',
    icon: '🐉',
    backdropClass: 'boss-ignivar',
    maxHp: 7600,
  },
  {
    id: 'auralis-storm-queen',
    villageLevel: 55,
    name: 'Auralis, Reine des Tempetes',
    title: 'Boss des Cites Celestes',
    icon: '⚡',
    backdropClass: 'boss-auralis',
    maxHp: 9500,
  },
  {
    id: 'zorath-astral-emperor',
    villageLevel: 60,
    name: 'Zorath l Empereur Astral',
    title: 'Boss du Cosmos Cristallin',
    icon: '🌌',
    backdropClass: 'boss-zorath',
    maxHp: 11800,
  },
  {
    id: 'archimandrite-velkan',
    villageLevel: 65,
    name: 'Velkan l Archimandrite',
    title: 'Boss de la Citadelle de Mana',
    icon: '\u{1fa84}',
    backdropClass: 'boss-velkan',
    maxHp: 14500,
  },
  {
    id: 'thalassa-pearl-queen',
    villageLevel: 70,
    name: 'Thalassa, Reine de Nacre',
    title: 'Boss du Trone des Marees',
    icon: '\u{1f9dc}',
    backdropClass: 'boss-thalassa',
    maxHp: 17600,
  },
  {
    id: 'horologos-prime',
    villageLevel: 75,
    name: 'Horologos Prime',
    title: 'Boss de la Metropole Chronique',
    icon: '\u2699\ufe0f',
    backdropClass: 'boss-horologos',
    maxHp: 21200,
  },
  {
    id: 'kharuun-horizon-lord',
    villageLevel: 80,
    name: 'Kharuun, Seigneur des Horizons',
    title: 'Boss de la Couronne des Horizons',
    icon: '\u{1f3c7}',
    backdropClass: 'boss-kharuun',
    maxHp: 25300,
  },
  {
    id: 'meridiane-alchemist',
    villageLevel: 85,
    name: 'Meridiane l Alchimiste',
    title: 'Boss du Palais de Transmutation',
    icon: '\u{1f9ea}',
    backdropClass: 'boss-meridiane',
    maxHp: 30000,
  },
  {
    id: 'specularis-mirror-king',
    villageLevel: 90,
    name: 'Specularis, Roi des Miroirs',
    title: 'Boss du Palais du Mirage',
    icon: '\u{1fa9e}',
    backdropClass: 'boss-specularis',
    maxHp: 35400,
  },
  {
    id: 'boreak-frost-crown',
    villageLevel: 95,
    name: 'Boreak, Couronne de Givre',
    title: 'Boss de la Couronne Boreale',
    icon: '\u2744\ufe0f',
    backdropClass: 'boss-boreak',
    maxHp: 41600,
  },
  {
    id: 'aetherion-empyrean',
    villageLevel: 100,
    name: 'Aetherion l Empyreen',
    title: 'Boss de l Empyree Royal',
    icon: '\u267e\ufe0f',
    backdropClass: 'boss-aetherion',
    maxHp: 48800,
  },
  {
    id: 'abyssal-regent',
    villageLevel: 105,
    name: 'Nerathys, Regent Abyssal',
    title: 'Boss de la Couronne Abyssale',
    icon: '\u{1f30a}',
    backdropClass: 'boss-abyssal-regent',
    maxHp: 57000,
  },
  {
    id: 'celestial-jade-emperor',
    villageLevel: 110,
    name: 'Yao-Lun, Empereur de Jade',
    title: 'Boss du Trone de Jade Celeste',
    icon: '\u{1f409}',
    backdropClass: 'boss-jade-emperor',
    maxHp: 66500,
  },
  {
    id: 'solar-scarab-pharaoh',
    villageLevel: 115,
    name: 'Khepra, Pharaon Scarabee',
    title: 'Boss du Palais du Scarabee Solaire',
    icon: '\u2600\ufe0f',
    backdropClass: 'boss-scarab-pharaoh',
    maxHp: 77600,
  },
  {
    id: 'galactic-core-sovereign',
    villageLevel: 120,
    name: 'Orionyx, Souverain du Noyau',
    title: 'Boss du Noyau Royal Galactique',
    icon: '\u{1f30c}',
    backdropClass: 'boss-galactic-core',
    maxHp: 90500,
  },
  {
    id: 'oneira-dream-queen',
    villageLevel: 125,
    name: 'Oneira, Reine des Songes',
    title: 'Boss du Palais de la Reine des Songes',
    icon: '\u{1f451}',
    backdropClass: 'boss-witch',
    maxHp: 105500,
  },
  {
    id: 'pyrrhos-phoenix',
    villageLevel: 130,
    name: 'Pyrrhos le Phoenix Rouge',
    title: 'Boss du Trone du Phoenix Rouge',
    icon: '\u{1f985}',
    backdropClass: 'boss-ignivar',
    maxHp: 123000,
  },
  {
    id: 'bellamorte-carnival-duke',
    villageLevel: 135,
    name: 'Bellamorte, Duc Carnaval',
    title: 'Boss du Palais du Duc Carnaval',
    icon: '\u{1f3ad}',
    backdropClass: 'boss-specularis',
    maxHp: 143500,
  },
  {
    id: 'taranok-storm-chief',
    villageLevel: 140,
    name: 'Taranok, Chef des Tempetes',
    title: 'Boss de la Couronne des Tempetes',
    icon: '\u26a1',
    backdropClass: 'boss-auralis',
    maxHp: 167000,
  },
  {
    id: 'melissara-hive-queen',
    villageLevel: 145,
    name: 'Melissara, Reine de la Ruche',
    title: 'Boss de la Citadelle de la Reine Abeille',
    icon: '\u{1f41d}',
    backdropClass: 'boss-harvester',
    maxHp: 194000,
  },
  {
    id: 'nyxarion-void-king',
    villageLevel: 150,
    name: 'Nyxarion, Roi du Vide',
    title: 'Boss du Trone du Vide Eternel',
    icon: '\u267e\ufe0f',
    backdropClass: 'boss-aetherion',
    maxHp: 225000,
  },
]

export function createInitialBossHp(): BossHpById {
  return {}
}

export function getBossForVillage(villageLevel: number): BossDefinition | null {
  return bossDefinitions.find((boss) => boss.villageLevel === villageLevel) ?? null
}

export function getBossCurrentHp(bossHp: BossHpById, boss: BossDefinition): number {
  return bossHp[boss.id] ?? boss.maxHp
}

export function isBossDefeated(defeatedBosses: BossId[], bossId: BossId): boolean {
  return defeatedBosses.includes(bossId)
}

export function getBossSlotDamage(
  symbols: [SlotSymbol, SlotSymbol, SlotSymbol],
  villageLevel: number,
  machineMultiplier: MachineMultiplier,
): number {
  const bossSymbolCount = symbols.filter((symbol) => symbol === 'boss').length

  if (bossSymbolCount <= 0) {
    return 0
  }

  const baseDamage = 10 + villageLevel * 1.8
  const alignmentMultiplier = bossSymbolCount === 1 ? 1 : bossSymbolCount === 2 ? 3 : 8
  const wagerMultiplier = Math.sqrt(machineMultiplier)

  return Math.max(1, Math.round(baseDamage * alignmentMultiplier * wagerMultiplier))
}

export function getBossDefeatReward(villageLevel: number): GameReward {
  const singleBuildingCost = Array.from({ length: BUILDING_MAX_LEVEL }, (_, level) =>
    getBuildingCost(level, villageLevel),
  ).reduce((total, cost) => total + cost, 0)
  const fullVillageCost = singleBuildingCost * buildings.length
  const bossTier = Math.max(1, Math.floor(villageLevel / 5))
  const chestReward =
    villageLevel >= 115
      ? { mythic: 1 }
      : villageLevel >= 105
        ? { legendary: 1 }
        : null

  const standardChestReward =
    villageLevel >= 50
      ? { legendary: 1 }
      : villageLevel >= 35
        ? { epic: 1 }
        : villageLevel >= 20
          ? { rare: 1 }
          : { common: 1 }

  return {
    coins: Math.round((fullVillageCost * 0.035) / 1000) * 1000,
    spins: 90 + villageLevel * 5,
    cards: 2 + Math.floor(villageLevel / 10),
    chests: chestReward ?? standardChestReward,
    randomChests: 1 + Math.floor(bossTier / 2),
    randomPotions: 2 + Math.floor(villageLevel / 15),
    artifactFragments: 12 + Math.floor(villageLevel / 8),
  }
}
