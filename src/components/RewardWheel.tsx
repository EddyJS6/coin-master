import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { canSpinRewardWheel, getRewardWheelPrizes, getRewardWheelRemainingMs } from '../lib/rewardWheel'
import { getRewardLabel } from '../lib/rewards'
import { useGameStore } from '../store/gameStore'
import GameIcon from './ui/GameIcon'

interface RewardWheelProps {
  now: number
}

function formatWheelTime(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export default function RewardWheel({ now }: RewardWheelProps) {
  const rewardWheel = useGameStore((state) => state.rewardWheel)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const spinRewardWheel = useGameStore((state) => state.spinRewardWheel)
  const [open, setOpen] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const prizes = useMemo(() => getRewardWheelPrizes(rewardWheel.level, villageLevel), [rewardWheel.level, villageLevel])
  const remainingMs = getRewardWheelRemainingMs(rewardWheel, now)
  const ready = canSpinRewardWheel(rewardWheel, now)
  const lastResult = rewardWheel.lastResult

  function handleSpin() {
    if (spinning) {
      return
    }

    if (!ready) {
      spinRewardWheel()
      return
    }

    const previousRotation = rotation
    spinRewardWheel()
    const result = useGameStore.getState().rewardWheel.lastResult
    const resultLevel = result?.level ?? rewardWheel.level
    const resultPrizes = getRewardWheelPrizes(resultLevel, villageLevel)
    const prizeIndex = Math.max(0, resultPrizes.findIndex((prize) => prize.id === result?.prizeId))
    const segmentAngle = 360 / resultPrizes.length
    const targetAngle = 360 - (prizeIndex * segmentAngle + segmentAngle / 2)
    const nextRotation = previousRotation + 360 * 5 + targetAngle

    setRotation(nextRotation)
    setSpinning(true)
    window.setTimeout(() => setSpinning(false), 2300)
  }

  return (
    <>
      <motion.button
        className={`reward-wheel-launcher ${ready ? 'is-ready' : ''}`}
        type="button"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.05, y: -3 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Ouvrir la roue royale"
      >
        <span className="reward-wheel-launcher-icon" aria-hidden="true">✦</span>
        <strong>Niv. {rewardWheel.level}</strong>
        <em>{ready ? 'Prêt' : formatWheelTime(remainingMs)}</em>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="reward-wheel-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.section
              className="reward-wheel-modal"
              initial={{ opacity: 0, scale: 0.82, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 18 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <button className="reward-wheel-close" type="button" onClick={() => setOpen(false)} aria-label="Fermer">
                ×
              </button>

              <div className="reward-wheel-heading">
                <GameIcon variant="trophy" size="lg" />
                <div>
                  <p className="eyebrow">Tour gratuit horaire</p>
                  <h2>Roue royale</h2>
                  <span>Niveau {rewardWheel.level} · {rewardWheel.claimedPrizeIds.length} / {prizes.length}</span>
                </div>
              </div>

              <div className="reward-wheel-stage">
                <span className="reward-wheel-pointer" />
                <motion.div
                  className="reward-wheel-disc"
                  animate={{ rotate: rotation }}
                  transition={{ duration: spinning ? 2.2 : 0.4, ease: spinning ? [0.12, 0.72, 0.12, 1] : 'easeOut' }}
                >
                  {prizes.map((prize, index) => {
                    const claimed = rewardWheel.claimedPrizeIds.includes(prize.id)
                    const angle = (360 / prizes.length) * index

                    return (
                      <div
                        className={`reward-wheel-slice ${prize.tone} ${claimed ? 'is-claimed' : ''}`}
                        key={prize.id}
                        style={{ transform: `rotate(${angle}deg)` }}
                      >
                        <span>
                          <strong>{prize.icon}</strong>
                          <em>{prize.shortLabel}</em>
                        </span>
                      </div>
                    )
                  })}
                  <span className="reward-wheel-hub">GO</span>
                </motion.div>
              </div>

              <div className="reward-wheel-prizes">
                {prizes.map((prize) => {
                  const claimed = rewardWheel.claimedPrizeIds.includes(prize.id)

                  return (
                    <article className={`reward-wheel-prize ${claimed ? 'is-claimed' : ''}`} key={prize.id}>
                      <span aria-hidden="true">{prize.icon}</span>
                      <div>
                        <strong>{prize.label}</strong>
                        <p>{getRewardLabel(prize.reward)}</p>
                      </div>
                    </article>
                  )
                })}
              </div>

              {lastResult ? (
                <div className="reward-wheel-last">
                  <strong>Dernier gain</strong>
                  <span>{getRewardLabel(lastResult.reward)}</span>
                </div>
              ) : null}

              <motion.button
                className="spin-button reward-wheel-spin"
                type="button"
                onClick={handleSpin}
                disabled={spinning || !ready}
                whileHover={!spinning && ready ? { scale: 1.03, y: -2 } : undefined}
                whileTap={!spinning && ready ? { scale: 0.96 } : undefined}
              >
                {ready ? (spinning ? 'La roue tourne...' : 'Tourner') : `Retour dans ${formatWheelTime(remainingMs)}`}
              </motion.button>
            </motion.section>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
