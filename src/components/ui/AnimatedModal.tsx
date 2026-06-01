import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { feedbackTone } from '../../lib/uiTheme'
import { useGameStore } from '../../store/gameStore'
import type { FeedbackKind, GameReward } from '../../types'
import GameIcon from './GameIcon'

const modalKinds: FeedbackKind[] = [
  'spin',
  'reward',
  'card',
  'attack',
  'raid',
  'upgrade',
  'village',
  'daily',
  'chest',
  'event',
  'minigame',
  'wheel',
  'shield',
  'potion',
  'shop',
  'boss',
  'bomb',
  'tree',
  'prestige',
  'artifact',
  'season',
  'chapter',
]

const slotFeedbackKinds: FeedbackKind[] = ['spin', 'reward', 'card', 'attack', 'raid', 'bomb', 'shield']

function getModalIcon(kind: FeedbackKind): Parameters<typeof GameIcon>[0]['variant'] {
  if (kind === 'spin') {
    return 'coin'
  }

  if (kind === 'reward' || kind === 'chest') {
    return 'chest'
  }

  if (kind === 'attack') {
    return 'hammer'
  }

  if (kind === 'raid') {
    return 'shovel'
  }

  if (kind === 'village') {
    return 'castle'
  }

  if (kind === 'daily') {
    return 'quest'
  }

  if (kind === 'event') {
    return 'event'
  }

  if (kind === 'minigame') {
    return 'dart'
  }

  if (kind === 'wheel') {
    return 'trophy'
  }

  if (kind === 'shield') {
    return 'shield'
  }

  if (kind === 'potion') {
    return 'potion'
  }

  if (kind === 'shop') {
    return 'shop'
  }

  if (kind === 'boss') {
    return 'boss'
  }

  if (kind === 'bomb') {
    return 'bomb'
  }

  if (kind === 'tree') {
    return 'tree'
  }

  if (kind === 'prestige') {
    return 'prestige'
  }

  if (kind === 'artifact') {
    return 'artifact'
  }

  if (kind === 'season') {
    return 'quest'
  }

  if (kind === 'chapter') {
    return 'castle'
  }

  return 'card'
}

function getRewardItems(rewards?: GameReward) {
  if (!rewards) {
    return []
  }

  const guaranteedCards = Object.entries(rewards.guaranteedCards ?? {}).map(([rarity, value]) => ({
    key: `guaranteed-${rarity}`,
    label: `+${value} carte ${rarity}`,
    icon: 'card' as const,
    value,
  }))
  const chests = Object.entries(rewards.chests ?? {}).map(([rarity, value]) => ({
    key: `chest-${rarity}`,
    label: `+${value} coffre ${rarity}`,
    icon: 'chest' as const,
    value,
  }))

  return [
    { key: 'coins', label: `+${(rewards.coins ?? 0).toLocaleString('fr-FR')} pièces`, icon: 'coin' as const, value: rewards.coins },
    { key: 'spins', label: `+${rewards.spins} tours`, icon: 'lightning' as const, value: rewards.spins },
    { key: 'shields', label: `+${rewards.shields} bouclier`, icon: 'shield' as const, value: rewards.shields },
    { key: 'kingTokens', label: `+${rewards.kingTokens} jeton du roi`, icon: 'kingToken' as const, value: rewards.kingTokens },
    { key: 'cardExchangeTokens', label: `+${rewards.cardExchangeTokens} jeton d'échange`, icon: 'cardExchange' as const, value: rewards.cardExchangeTokens },
    { key: 'artifactFragments', label: `+${rewards.artifactFragments} fragment d'artefact`, icon: 'artifact' as const, value: rewards.artifactFragments },
    { key: 'cards', label: `+${rewards.cards} carte`, icon: 'card' as const, value: rewards.cards },
    ...guaranteedCards,
    { key: 'simpleChests', label: `+${rewards.simpleChests} coffre`, icon: 'chest' as const, value: rewards.simpleChests },
    ...chests,
    { key: 'randomChests', label: `+${rewards.randomChests} coffre`, icon: 'chest' as const, value: rewards.randomChests },
    { key: 'randomPotions', label: `+${rewards.randomPotions} potion`, icon: 'potion' as const, value: rewards.randomPotions },
  ].filter((item) => (item.value ?? 0) > 0)
}
export default function AnimatedModal() {
  const feedback = useGameStore((state) => state.lastFeedback)
  const [visibleId, setVisibleId] = useState<number | null>(null)
  const lastSeenFeedbackId = useRef(feedback.id)
  const rewardItems = getRewardItems(feedback.rewards)

  useEffect(() => {
    if (lastSeenFeedbackId.current === feedback.id) {
      return
    }

    lastSeenFeedbackId.current = feedback.id

    if (!modalKinds.includes(feedback.kind)) {
      return
    }

    const revealDelay = slotFeedbackKinds.includes(feedback.kind) ? 3200 : 0
    const revealTimer = window.setTimeout(() => setVisibleId(feedback.id), revealDelay)
    const hideTimer = window.setTimeout(() => setVisibleId(null), revealDelay + 2100)

    return () => {
      window.clearTimeout(revealTimer)
      window.clearTimeout(hideTimer)
    }
  }, [feedback])

  return (
    <AnimatePresence>
      {visibleId === feedback.id ? (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <span className="modal-coin modal-coin-one" />
          <span className="modal-coin modal-coin-two" />
          <span className="modal-coin modal-coin-three" />
          <motion.div
            className={`reward-modal ${feedbackTone[feedback.kind]}`}
            initial={{ opacity: 0, scale: 0.58, rotate: -7, y: 48 }}
            animate={{ opacity: 1, scale: [0.58, 1.08, 1], rotate: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.78, rotate: 3, y: 24 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18 }}
          >
            <span className="modal-burst" />
            <span className="modal-sparkle modal-sparkle-one">✦</span>
            <span className="modal-sparkle modal-sparkle-two">✦</span>
            <span className="modal-sparkle modal-sparkle-three">✦</span>
            <div className="modal-icon">
              <GameIcon variant={getModalIcon(feedback.kind)} size="xl" />
            </div>
            <h2>{feedback.title}</h2>
            <p>{feedback.message}</p>
            {rewardItems.length > 0 ? (
              <div className="modal-rewards" aria-label="Récompenses gagnées">
                {rewardItems.map((item, index) => (
                  <motion.span
                    className="modal-reward-chip"
                    key={item.key}
                    initial={{ opacity: 0, y: 18, scale: 0.75 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 0.22 + index * 0.08, type: 'spring', stiffness: 320, damping: 16 }}
                  >
                    <GameIcon variant={item.icon} size="sm" />
                    {item.label}
                  </motion.span>
                ))}
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
