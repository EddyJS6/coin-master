import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { getKingWheelPrizes } from '../lib/kingWheel'
import { getRewardLabel } from '../lib/rewards'
import { useGameStore } from '../store/gameStore'
import GameIcon from './ui/GameIcon'

interface KingWheelProps {
  now: number
}

export default function KingWheel({ now }: KingWheelProps) {
  void now
  const kingWheel = useGameStore((state) => state.kingWheel)
  const kingTokens = useGameStore((state) => state.kingTokens)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const spinKingWheel = useGameStore((state) => state.spinKingWheel)
  const [open, setOpen] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const prizes = useMemo(() => getKingWheelPrizes(kingWheel.level, villageLevel), [kingWheel.level, villageLevel])
  const ready = kingTokens > 0
  const lastResult = kingWheel.lastResult

  function handleSpin() {
    if (spinning) {
      return
    }

    if (!ready) {
      spinKingWheel()
      return
    }

    const previousRotation = rotation
    spinKingWheel()
    const result = useGameStore.getState().kingWheel.lastResult
    const resultLevel = result?.level ?? kingWheel.level
    const resultPrizes = getKingWheelPrizes(resultLevel, villageLevel)
    const prizeIndex = Math.max(0, resultPrizes.findIndex((prize) => prize.id === result?.prizeId))
    const segmentAngle = 360 / resultPrizes.length
    const targetAngle = 360 - (prizeIndex * segmentAngle + segmentAngle / 2)
    const nextRotation = previousRotation + 360 * 6 + targetAngle

    setRotation(nextRotation)
    setSpinning(true)
    window.setTimeout(() => setSpinning(false), 2600)
  }

  return (
    <>
      <motion.button
        className={`reward-wheel-launcher king-wheel-launcher ${ready ? 'is-ready' : ''}`}
        type="button"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.05, y: -3 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Ouvrir la Roue du Roi"
      >
        <span className="reward-wheel-launcher-icon king-wheel-token" aria-hidden="true">
          <span>♛</span>
        </span>
        <strong>Roi {kingWheel.level}</strong>
        <em>{kingTokens} jeton{kingTokens > 1 ? 's' : ''}</em>
      </motion.button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="reward-wheel-backdrop king-wheel-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.section
              className="reward-wheel-modal king-wheel-modal"
              initial={{ opacity: 0, scale: 0.82, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 18 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <button className="reward-wheel-close" type="button" onClick={() => setOpen(false)} aria-label="Fermer">
                ×
              </button>

              <div className="reward-wheel-heading king-wheel-heading">
                <GameIcon variant="kingToken" size="lg" />
                <div>
                  <p className="eyebrow">Roue premium</p>
                  <h2>Roue du Roi</h2>
                  <span>
                    Niveau {kingWheel.level} · {kingWheel.claimedPrizeIds.length} prix verrouillés · {kingTokens} jeton
                    {kingTokens > 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              <div className="reward-wheel-stage">
                <span className="reward-wheel-pointer king-wheel-pointer" />
                <motion.div
                  className="reward-wheel-disc king-wheel-disc"
                  animate={{ rotate: rotation }}
                  transition={{ duration: spinning ? 2.5 : 0.4, ease: spinning ? [0.12, 0.72, 0.12, 1] : 'easeOut' }}
                >
                  {prizes.map((prize, index) => {
                    const claimed = kingWheel.claimedPrizeIds.includes(prize.id)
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
                  <span className="reward-wheel-hub king-wheel-hub">ROI</span>
                </motion.div>
              </div>

              <div className="reward-wheel-prizes">
                {prizes.map((prize) => {
                  const claimed = kingWheel.claimedPrizeIds.includes(prize.id)

                  return (
                    <article className={`reward-wheel-prize king-wheel-prize ${claimed ? 'is-claimed' : ''}`} key={prize.id}>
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
                <div className="reward-wheel-last king-wheel-last">
                  <strong>Dernier gain</strong>
                  <span>{getRewardLabel(lastResult.reward)}</span>
                </div>
              ) : null}

              <motion.button
                className="spin-button reward-wheel-spin king-wheel-spin"
                type="button"
                onClick={handleSpin}
                disabled={spinning || !ready}
                whileHover={!spinning && ready ? { scale: 1.03, y: -2 } : undefined}
                whileTap={!spinning && ready ? { scale: 0.96 } : undefined}
              >
                {ready ? (spinning ? 'La roue tourne...' : 'Tourner avec 1 jeton') : 'Aucun jeton du roi'}
              </motion.button>
            </motion.section>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
