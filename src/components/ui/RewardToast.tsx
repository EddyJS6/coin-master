import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { feedbackTone } from '../../lib/uiTheme'
import { useGameStore } from '../../store/gameStore'
import type { FeedbackKind } from '../../types'
import GameIcon from './GameIcon'

const iconByKind: Record<FeedbackKind, Parameters<typeof GameIcon>[0]['variant']> = {
  spin: 'lightning',
  reward: 'chest',
  card: 'card',
  attack: 'hammer',
  raid: 'shovel',
  upgrade: 'upgrade',
  village: 'castle',
  daily: 'quest',
  chest: 'chest',
  event: 'event',
  minigame: 'dart',
  wheel: 'trophy',
  shield: 'shield',
  potion: 'potion',
  shop: 'shop',
  boss: 'boss',
  bomb: 'bomb',
  tree: 'tree',
  prestige: 'prestige',
  artifact: 'artifact',
  season: 'quest',
  chapter: 'castle',
  warning: 'warning',
}

const hiddenToastKinds: FeedbackKind[] = ['spin', 'reward', 'card', 'attack', 'raid', 'bomb', 'shield']

export default function RewardToast() {
  const feedback = useGameStore((state) => state.lastFeedback)
  const [visibleId, setVisibleId] = useState(feedback.id)
  const shouldShowToast = !hiddenToastKinds.includes(feedback.kind)

  useEffect(() => {
    setVisibleId(hiddenToastKinds.includes(feedback.kind) ? -1 : feedback.id)
    const timer = window.setTimeout(() => setVisibleId(-1), 2800)
    return () => window.clearTimeout(timer)
  }, [feedback.id, feedback.kind])

  return (
    <AnimatePresence>
      {shouldShowToast && visibleId === feedback.id ? (
        <motion.aside
          className={`reward-toast ${feedbackTone[feedback.kind]}`}
          initial={{ opacity: 0, y: -20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -18, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        >
          <span>
            <GameIcon variant={iconByKind[feedback.kind]} size="md" />
          </span>
          <div>
            <strong>{feedback.title}</strong>
            <p>{feedback.message}</p>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  )
}
