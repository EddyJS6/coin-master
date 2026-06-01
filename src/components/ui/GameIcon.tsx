import type { SlotSymbol } from '../../types'

type GameIconVariant =
  | SlotSymbol
  | 'castle'
  | 'clock'
  | 'quest'
  | 'chest'
  | 'event'
  | 'upgrade'
  | 'trophy'
  | 'warning'
  | 'house'
  | 'tower'
  | 'market'
  | 'statue'
  | 'wall'
  | 'lock'
  | 'spark'
  | 'music'
  | 'sound'
  | 'muted'
  | 'potion'
  | 'shop'
  | 'boss'
  | 'tree'
  | 'prestige'
  | 'artifact'
  | 'progress'
  | 'kingToken'
  | 'cardExchange'
  | 'gem'
  | 'pickaxe'

const iconGlyphs: Record<GameIconVariant, string> = {
  coin: '\u{1fa99}',
  bag: '\u{1f4b0}',
  hammer: '\u{1f528}',
  shovel: '\u26cf\ufe0f',
  shield: '\u{1f6e1}\ufe0f',
  card: '\u{1f3b4}',
  lightning: '\u26a1',
  bomb: '\u{1f4a3}',
  anvil: '\u2692\ufe0f',
  wheat: '\u{1f33e}',
  dart: '\u{1f3af}',
  castle: '\u{1f3f0}',
  clock: '\u23f1\ufe0f',
  quest: '\u{1f4dc}',
  chest: '\u{1f381}',
  event: '\u{1f525}',
  upgrade: '\u2728',
  trophy: '\u{1f3c6}',
  warning: '!',
  music: '\u266b',
  sound: '\u25b6',
  muted: '\u00d7',
  potion: '\u{1f9ea}',
  shop: '\u{1f3ea}',
  boss: '\u{1f451}',
  tree: '\u{1f333}',
  prestige: '\u2728',
  artifact: '\u{1f3fa}',
  progress: '\u{1f4ca}',
  kingToken: '\u{1f451}',
  cardExchange: '\u{1f3b4}',
  gem: '\u{1f48e}',
  pickaxe: '\u26cf\ufe0f',
  house: '\u{1f3e1}',
  tower: '\u{1f5fc}',
  market: '\u{1f3ea}',
  statue: '\u{1f5ff}',
  wall: '\u{1f9f1}',
  lock: '\u{1f512}',
  spark: '\u2726',
}

interface GameIconProps {
  variant: GameIconVariant
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

export default function GameIcon({ variant, size = 'md', className = '' }: GameIconProps) {
  return (
    <span className={`game-icon game-icon-${variant} game-icon-${size} ${className}`} aria-hidden="true">
      <span>{iconGlyphs[variant]}</span>
    </span>
  )
}
