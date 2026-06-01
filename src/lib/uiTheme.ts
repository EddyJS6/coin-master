import type { BuildingId, CardId, FeedbackKind, SlotSymbol } from '../types'

export const symbolTone: Record<SlotSymbol, string> = {
  coin: 'tone-gold',
  bag: 'tone-amber',
  hammer: 'tone-coral',
  shovel: 'tone-emerald',
  shield: 'tone-sky',
  card: 'tone-violet',
  lightning: 'tone-lime',
  bomb: 'tone-smoke',
  boss: 'tone-violet',
  anvil: 'tone-coral',
  wheat: 'tone-harvest',
  dart: 'tone-coral',
}

export const buildingTone: Record<BuildingId, string> = {
  house: 'tone-coral',
  tower: 'tone-sky',
  market: 'tone-emerald',
  statue: 'tone-violet',
  wall: 'tone-amber',
}

export const cardTone: Record<CardId, string> = {
  'sun-crown': 'card-sun',
  'moon-key': 'card-moon',
  'ember-forge': 'card-ember',
  'river-map': 'card-river',
  'golden-apple': 'card-orchard',
  'storm-banner': 'card-storm',
  'crystal-gate': 'card-crystal',
  'royal-seal': 'card-royal',
  'ancient-drum': 'card-ancient',
}

export const feedbackTone: Record<FeedbackKind, string> = {
  spin: 'feedback-blue',
  reward: 'feedback-gold',
  card: 'feedback-violet',
  attack: 'feedback-coral',
  raid: 'feedback-emerald',
  upgrade: 'feedback-blue',
  village: 'feedback-gold',
  daily: 'feedback-emerald',
  chest: 'feedback-gold',
  event: 'feedback-violet',
  minigame: 'feedback-coral',
  wheel: 'feedback-gold',
  shield: 'feedback-blue',
  potion: 'feedback-violet',
  shop: 'feedback-gold',
  boss: 'feedback-coral',
  bomb: 'feedback-warning',
  tree: 'feedback-emerald',
  prestige: 'feedback-violet',
  artifact: 'feedback-gold',
  season: 'feedback-emerald',
  chapter: 'feedback-gold',
  warning: 'feedback-warning',
}
