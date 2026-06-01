import { motion } from 'framer-motion'
import { useMemo, type CSSProperties } from 'react'
import {
  BONUS_DART_SPIN_TARGET,
  FREE_DART_INTERVAL_MS,
  HAPPY_BALLOONS_MAX_LEVEL,
  getMiniGameTimeRemaining,
  getNextFreeDartRemaining,
} from '../lib/minigames'
import { getRewardLabel } from '../lib/rewards'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import SectionTitle from './ui/SectionTitle'

interface HappyBalloonsMiniGameProps {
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

export default function HappyBalloonsMiniGame({ now }: HappyBalloonsMiniGameProps) {
  const activeMiniGame = useGameStore((state) => state.activeMiniGame)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const popMiniGameBalloon = useGameStore((state) => state.popMiniGameBalloon)
  const rewardLabels = useMemo(
    () =>
      new Map(
        (activeMiniGame?.balloons ?? []).map((balloon) => [
          balloon.id,
          getRewardLabel(balloon.reward, villageLevel),
        ]),
      ),
    [activeMiniGame?.balloons, villageLevel],
  )

  if (!activeMiniGame) {
    return (
      <GameCard className="happy-balloons-panel" variant="event">
        <SectionTitle
          eyebrow="Mini-jeu"
          title="Ballons Joyeux"
          icon={<GameIcon variant="dart" size="lg" />}
        />
        <div className="mini-game-empty">
          <strong>Evenement termine</strong>
          <p>Les ballons ont quitte la fete pour le moment.</p>
        </div>
      </GameCard>
    )
  }

  const poppedCount = activeMiniGame.balloons.filter((balloon) => balloon.popped).length
  const totalDarts = activeMiniGame.freeDarts + activeMiniGame.bonusDarts
  const nextFreeDartRemaining = getNextFreeDartRemaining(activeMiniGame, now)
  const spinDartProgress = activeMiniGame.spinDartProgress ?? 0
  const spinsUntilBonusDart = BONUS_DART_SPIN_TARGET - spinDartProgress
  const canPop = totalDarts > 0 && !activeMiniGame.completed

  return (
    <GameCard className="happy-balloons-panel" variant="event">
      <SectionTitle
        eyebrow="Mini-jeu"
        title={activeMiniGame.name}
        icon={<GameIcon variant="dart" size="lg" />}
        aside={
          <div className="mini-game-timer">
            <GameIcon variant="clock" size="sm" />
            <strong>{formatLongTime(getMiniGameTimeRemaining(activeMiniGame, now))}</strong>
          </div>
        }
      />

      <div className="happy-balloons-hero">
        <div className="happy-balloons-copy">
          <span className="mini-game-kicker">Niveau {activeMiniGame.level} / {HAPPY_BALLOONS_MAX_LEVEL}</span>
          <h3>{activeMiniGame.completed ? 'Tous les jackpots sont trouves' : 'Trouve le jackpot cache'}</h3>
          <p>
            {activeMiniGame.completed
              ? 'Le dernier cadeau a ete ouvert. Le mini-jeu restera visible jusqu a la fin du compte a rebours.'
              : 'Un seul ballon contient le jackpot du niveau. Chaque autre ballon cache une recompense unique.'}
          </p>
        </div>

        <div className="dart-wallet" aria-label="Flechettes disponibles">
          <div>
            <GameIcon variant="dart" size="md" />
            <span>Total</span>
            <strong>{totalDarts}</strong>
          </div>
          <div>
            <span>Gratuite</span>
            <strong>{activeMiniGame.freeDarts}</strong>
            <em>
              {activeMiniGame.freeDarts >= 1
                ? 'prete'
                : `${formatLongTime(nextFreeDartRemaining)} / ${formatLongTime(FREE_DART_INTERVAL_MS)}`}
            </em>
          </div>
          <div>
            <span>Bonus</span>
            <strong>{activeMiniGame.bonusDarts}</strong>
            <em>{spinsUntilBonusDart} spins</em>
          </div>
        </div>
      </div>

      <div className="mini-game-progress">
        <div>
          <span>{poppedCount} / {activeMiniGame.balloons.length} ballons</span>
          <strong>{activeMiniGame.completed ? 'Final termine' : 'Progression du niveau'}</strong>
        </div>
        <ProgressBar value={poppedCount} max={activeMiniGame.balloons.length} label="Progression Ballons Joyeux" />
      </div>

      <div
        className="balloon-grid"
        style={{ '--balloon-count': activeMiniGame.balloons.length } as CSSProperties}
      >
        {activeMiniGame.balloons.map((balloon, index) => {
          const rewardLabel = rewardLabels.get(balloon.id) ?? ''

          return (
            <motion.button
              className={`balloon-button balloon-color-${index % 6} ${balloon.popped ? 'is-popped' : ''} ${
                balloon.isJackpot && balloon.popped ? 'is-jackpot' : ''
              }`}
              key={balloon.id}
              type="button"
              onClick={() => popMiniGameBalloon(balloon.id)}
              disabled={balloon.popped || !canPop}
              whileHover={!balloon.popped && canPop ? { y: -6, scale: 1.04 } : undefined}
              whileTap={!balloon.popped && canPop ? { scale: 0.9 } : undefined}
              aria-label={balloon.popped ? rewardLabel : `Eclater le ballon ${index + 1}`}
            >
              <span className="balloon-string" />
              <span className="balloon-shape" aria-hidden="true" />
              <span className="balloon-reward">
                {balloon.popped ? (
                  <>
                    <strong>{balloon.isJackpot ? 'Jackpot' : 'Gain'}</strong>
                    <em>{rewardLabel}</em>
                  </>
                ) : (
                  <>
                    <strong>?</strong>
                    <em>Cadeau cache</em>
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
