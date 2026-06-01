import { motion } from 'framer-motion'
import { useMemo, type CSSProperties } from 'react'
import {
  BONUS_DART_SPIN_TARGET,
  FREE_DART_INTERVAL_MS,
  GEM_MINE_MAX_LEVEL,
  getMiniGameTimeRemaining,
  getNextFreeDartRemaining,
} from '../lib/minigames'
import { getRewardLabel } from '../lib/rewards'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import SectionTitle from './ui/SectionTitle'

interface GemMineMiniGameProps {
  now: number
}

function formatLongTime(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000))
  const days = Math.floor(totalSeconds / 86_400)
  const hours = Math.floor((totalSeconds % 86_400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  if (days > 0) {
    return `${days}j ${hours}h ${minutes.toString().padStart(2, '0')}m`
  }

  return `${hours}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`
}

export default function GemMineMiniGame({ now }: GemMineMiniGameProps) {
  const activeMiniGame = useGameStore((state) => state.activeMiniGame)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const popMiniGameBalloon = useGameStore((state) => state.popMiniGameBalloon)
  const rewardLabels = useMemo(
    () =>
      new Map(
        (activeMiniGame?.balloons ?? []).map((block) => [
          block.id,
          getRewardLabel(block.reward, villageLevel),
        ]),
      ),
    [activeMiniGame?.balloons, villageLevel],
  )

  if (!activeMiniGame || activeMiniGame.eventId !== 'gem-mine') {
    return null
  }

  const openedCount = activeMiniGame.balloons.filter((block) => block.popped).length
  const totalPickaxes = activeMiniGame.freeDarts + activeMiniGame.bonusDarts
  const nextFreePickaxeRemaining = getNextFreeDartRemaining(activeMiniGame, now)
  const spinToolProgress = activeMiniGame.spinDartProgress ?? 0
  const spinsUntilBonusPickaxe = BONUS_DART_SPIN_TARGET - spinToolProgress
  const canBreak = totalPickaxes > 0 && !activeMiniGame.completed

  return (
    <GameCard className="gem-mine-panel" variant="event">
      <SectionTitle
        eyebrow="Mini-jeu"
        title={activeMiniGame.name}
        icon={<GameIcon variant="gem" size="lg" />}
        aside={
          <div className="mini-game-timer">
            <GameIcon variant="clock" size="sm" />
            <strong>{formatLongTime(getMiniGameTimeRemaining(activeMiniGame, now))}</strong>
          </div>
        }
      />

      <div className="gem-mine-hero">
        <div className="gem-mine-copy">
          <span className="mini-game-kicker">Niveau {activeMiniGame.level} / {GEM_MINE_MAX_LEVEL}</span>
          <h3>{activeMiniGame.completed ? 'La mine est entièrement vidée' : 'Trouve la gemme royale'}</h3>
          <p>
            {activeMiniGame.completed
              ? 'Le dernier filon a ete exploite. Le mini-jeu restera visible jusqu a la fin du compte a rebours.'
              : 'Chaque bloc cache une recompense unique. La gemme royale declenche le jackpot du niveau.'}
          </p>
        </div>

        <div className="dart-wallet" aria-label="Pioches disponibles">
          <div>
            <GameIcon variant="pickaxe" size="md" />
            <span>Total</span>
            <strong>{totalPickaxes}</strong>
          </div>
          <div>
            <span>Gratuite</span>
            <strong>{activeMiniGame.freeDarts}</strong>
            <em>
              {activeMiniGame.freeDarts >= 1
                ? 'prete'
                : `${formatLongTime(nextFreePickaxeRemaining)} / ${formatLongTime(FREE_DART_INTERVAL_MS)}`}
            </em>
          </div>
          <div>
            <span>Bonus</span>
            <strong>{activeMiniGame.bonusDarts}</strong>
            <em>{spinsUntilBonusPickaxe} spins</em>
          </div>
        </div>
      </div>

      <div className="mini-game-progress">
        <div>
          <span>{openedCount} / {activeMiniGame.balloons.length} blocs</span>
          <strong>{activeMiniGame.completed ? 'Final termine' : 'Progression du filon'}</strong>
        </div>
        <ProgressBar value={openedCount} max={activeMiniGame.balloons.length} label="Progression Mine des Gemmes" />
      </div>

      <div
        className="gem-grid"
        style={{ '--gem-count': activeMiniGame.balloons.length } as CSSProperties}
      >
        {activeMiniGame.balloons.map((block, index) => {
          const rewardLabel = rewardLabels.get(block.id) ?? ''

          return (
            <motion.button
              className={`gem-block gem-color-${index % 5} ${block.popped ? 'is-open' : ''} ${
                block.isJackpot && block.popped ? 'is-jackpot' : ''
              }`}
              key={block.id}
              type="button"
              onClick={() => popMiniGameBalloon(block.id)}
              disabled={block.popped || !canBreak}
              whileHover={!block.popped && canBreak ? { y: -5, scale: 1.035 } : undefined}
              whileTap={!block.popped && canBreak ? { scale: 0.92 } : undefined}
              aria-label={block.popped ? rewardLabel : `Casser le bloc ${index + 1}`}
            >
              <span className="gem-rock" aria-hidden="true" />
              <span className="gem-reward">
                {block.popped ? (
                  <>
                    <strong>{block.isJackpot ? 'Gemme royale' : 'Filon'}</strong>
                    <em>{rewardLabel}</em>
                  </>
                ) : (
                  <>
                    <strong>?</strong>
                    <em>Bloc scelle</em>
                  </>
                )}
              </span>
            </motion.button>
          )
        })}
      </div>
    </GameCard>
  )
}
