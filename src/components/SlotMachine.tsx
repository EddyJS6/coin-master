import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import spinSound from '../../floraphonic-you-win-sequence-1-183948.mp3'
import { getBossForVillage, isBossDefeated } from '../lib/bosses'
import { getChapterQuestDefinition } from '../lib/chapterQuests'
import {
  MACHINE_MULTIPLIERS,
  getRandomSlotSymbol,
  getSlotSymbolsForContext,
  symbolIcons,
  symbolLabels,
} from '../lib/gameLogic'
import {
  getMachineEventDefinition,
  getMachineEventSlotSymbol,
  getNextMachineEventMilestone,
  isMachineEventMilestoneClaimed,
} from '../lib/machineEvents'
import { formatPotionTime, getPotionRemainingMs, potionDefinitions } from '../lib/potions'
import { getRewardLabel } from '../lib/rewards'
import { symbolTone } from '../lib/uiTheme'
import { useGameStore } from '../store/gameStore'
import type { MachineMultiplier, SlotSymbol } from '../types'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'

interface SlotMachineProps {
  now: number
}

function randomDisplaySymbols(
  includeMachineEventSymbols: boolean,
  includeBossSymbol: boolean,
  machineEventSymbol: SlotSymbol,
): [SlotSymbol, SlotSymbol, SlotSymbol] {
  return [
    getRandomSlotSymbol(undefined, includeMachineEventSymbols, includeBossSymbol, machineEventSymbol),
    getRandomSlotSymbol(undefined, includeMachineEventSymbols, includeBossSymbol, machineEventSymbol),
    getRandomSlotSymbol(undefined, includeMachineEventSymbols, includeBossSymbol, machineEventSymbol),
  ]
}

function formatMachineEventTime(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000))
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return `${hours}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`
}

export default function SlotMachine({ now }: SlotMachineProps) {
  const spins = useGameStore((state) => state.spins)
  const machineMultiplier = useGameStore((state) => state.machineMultiplier)
  const setMachineMultiplier = useGameStore((state) => state.setMachineMultiplier)
  const activePotions = useGameStore((state) => state.activePotions)
  const activeMachineEvent = useGameStore((state) => state.activeMachineEvent)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const prestige = useGameStore((state) => state.prestige)
  const defeatedBosses = useGameStore((state) => state.defeatedBosses)
  const claimMachineEventMilestone = useGameStore((state) => state.claimMachineEventMilestone)
  const soundEnabled = useGameStore((state) => state.soundEnabled)
  const lastResult = useGameStore((state) => state.lastResult)
  const statusMessage = useGameStore((state) => state.statusMessage)
  const spin = useGameStore((state) => state.spin)
  const [isSpinning, setIsSpinning] = useState(false)
  const [revealedReels, setRevealedReels] = useState(3)
  const [displaySymbols, setDisplaySymbols] = useState<[SlotSymbol, SlotSymbol, SlotSymbol]>(
    lastResult?.symbols ?? ['coin', 'bag', 'shield'],
  )
  const revealedReelsRef = useRef(3)
  const finalSymbolsRef = useRef<[SlotSymbol, SlotSymbol, SlotSymbol]>(displaySymbols)
  const timersRef = useRef<number[]>([])
  const spinSoundRef = useRef<HTMLAudioElement | null>(null)

  const hasMachineEvent = activeMachineEvent !== null
  const activeBoss = getBossForVillage(villageLevel)
  const hasActiveBoss = Boolean(activeBoss && !isBossDefeated(defeatedBosses, activeBoss.id))
  const machineEventSymbol = activeMachineEvent ? getMachineEventSlotSymbol(activeMachineEvent.eventId) : 'wheat'
  const eventSymbols = getSlotSymbolsForContext(hasMachineEvent, hasActiveBoss, machineEventSymbol)
  const symbolStrip = useMemo(() => eventSymbols.map((symbol) => symbolIcons[symbol]).join(' '), [eventSymbols])
  const machineEventDefinition = activeMachineEvent ? getMachineEventDefinition(activeMachineEvent.eventId) : null
  const chapterSkin = getChapterQuestDefinition(villageLevel)
  const prestigeSkinClass =
    prestige.level >= 50 ? 'machine-prestige-royal' : prestige.level >= 20 ? 'machine-prestige-lit' : ''
  const nextMachineMilestone = activeMachineEvent ? getNextMachineEventMilestone(activeMachineEvent) : undefined
  const previousMachineMilestonePoints =
    activeMachineEvent && nextMachineMilestone
      ? machineEventDefinition?.milestones[nextMachineMilestone.level - 2]?.points ?? 0
      : 0
  const machineMilestoneProgress =
    activeMachineEvent && nextMachineMilestone
      ? Math.max(0, activeMachineEvent.points - previousMachineMilestonePoints)
      : activeMachineEvent?.points ?? 0
  const machineMilestoneTarget = nextMachineMilestone ? nextMachineMilestone.points - previousMachineMilestonePoints : 1
  const machineEventReady = Boolean(
    activeMachineEvent &&
      nextMachineMilestone &&
      activeMachineEvent.points >= nextMachineMilestone.points &&
      !isMachineEventMilestoneClaimed(activeMachineEvent, nextMachineMilestone),
  )
  const harvestGainKey = activeMachineEvent?.lastGain?.createdAt ?? 0
  const activePotionItems = potionDefinitions
    .map((potion) => ({
      potion,
      remainingMs: getPotionRemainingMs(activePotions, potion.id),
    }))
    .filter((item) => item.remainingMs > 0)
  const hasTriple =
    Boolean(lastResult) &&
    !isSpinning &&
    lastResult?.symbols[0] === lastResult?.symbols[1] &&
    lastResult?.symbols[1] === lastResult?.symbols[2] &&
    lastResult?.symbols[0] !== 'bomb'
  const bombEffect = !isSpinning ? lastResult?.bombEffect : undefined
  const hasBombEffect = Boolean(bombEffect)
  const isBombProtected = bombEffect?.kind === 'shielded'
  const frameEffectClass = isBombProtected ? 'is-protected' : hasBombEffect ? 'has-bomb-blast' : ''
  const selectedMultiplierIndex = MACHINE_MULTIPLIERS.indexOf(machineMultiplier)
  const maxMultiplier = MACHINE_MULTIPLIERS[MACHINE_MULTIPLIERS.length - 1]
  const shortcutMultipliers = [
    { label: 'MIN', value: MACHINE_MULTIPLIERS[0] },
    { label: 'x100', value: 100 },
    { label: 'x1000', value: 1000 },
    { label: 'MAX', value: maxMultiplier },
  ].filter(
    (shortcut, index, shortcuts) =>
      MACHINE_MULTIPLIERS.includes(shortcut.value as MachineMultiplier) &&
      shortcuts.findIndex((item) => item.value === shortcut.value) === index,
  )

  useEffect(() => {
    if (!isSpinning && lastResult) {
      setDisplaySymbols(lastResult.symbols)
      finalSymbolsRef.current = lastResult.symbols
    }
  }, [isSpinning, lastResult])

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer))
      timersRef.current = []
    }
  }, [])

  function handleSpin() {
    if (isSpinning || spins < machineMultiplier) {
      return
    }

    if (soundEnabled && spinSoundRef.current) {
      spinSoundRef.current.currentTime = 0
      void spinSoundRef.current.play().catch(() => undefined)
    }

    setIsSpinning(true)
    setRevealedReels(0)
    revealedReelsRef.current = 0
    spin()

    const result = useGameStore.getState().lastResult
    const finalSymbols = result?.symbols ?? randomDisplaySymbols(hasMachineEvent, hasActiveBoss, machineEventSymbol)
    finalSymbolsRef.current = finalSymbols
    timersRef.current.forEach((timer) => window.clearTimeout(timer))
    timersRef.current = []

    const animation = window.setInterval(() => {
      const randomSymbols = randomDisplaySymbols(hasMachineEvent, hasActiveBoss, machineEventSymbol)
      const revealedCount = revealedReelsRef.current

      setDisplaySymbols([
        revealedCount >= 1 ? finalSymbolsRef.current[0] : randomSymbols[0],
        revealedCount >= 2 ? finalSymbolsRef.current[1] : randomSymbols[1],
        revealedCount >= 3 ? finalSymbolsRef.current[2] : randomSymbols[2],
      ])
    }, 70)

    function revealReels(count: number) {
      revealedReelsRef.current = count
      setRevealedReels(count)
      setDisplaySymbols((currentSymbols) => [
        count >= 1 ? finalSymbols[0] : currentSymbols[0],
        count >= 2 ? finalSymbols[1] : currentSymbols[1],
        count >= 3 ? finalSymbols[2] : currentSymbols[2],
      ])
    }

    timersRef.current = [
      window.setTimeout(() => revealReels(1), 1000),
      window.setTimeout(() => revealReels(2), 2000),
      window.setTimeout(() => revealReels(3), 3000),
      window.setTimeout(() => {
        window.clearInterval(animation)
        setDisplaySymbols(finalSymbols)
        setIsSpinning(false)
        setRevealedReels(3)
        revealedReelsRef.current = 3
      }, 3200),
    ]
  }

  function selectMultiplier(multiplier: number) {
    if (isSpinning || !MACHINE_MULTIPLIERS.includes(multiplier as MachineMultiplier)) {
      return
    }

    setMachineMultiplier(multiplier as MachineMultiplier)
  }

  function nudgeMultiplier(direction: -1 | 1) {
    const nextIndex = Math.max(0, Math.min(MACHINE_MULTIPLIERS.length - 1, selectedMultiplierIndex + direction))
    selectMultiplier(MACHINE_MULTIPLIERS[nextIndex])
  }

  return (
    <GameCard
      className={`royal-slot-panel ${chapterSkin.skinClass} ${prestigeSkinClass}`}
      variant="hero"
      aria-label="Machine à sous"
    >
      <audio ref={spinSoundRef} src={spinSound} preload="auto" />

      <section
        className={`royal-slot-shell ${chapterSkin.skinClass} ${prestigeSkinClass} ${
          hasMachineEvent ? 'has-machine-event' : 'no-machine-event'
        } ${frameEffectClass}`}
      >
        <header className="royal-slot-header">
          <div className="royal-slot-chapter">
            <span aria-hidden="true">{chapterSkin.icon}</span>
            <div>
              <strong>{chapterSkin.title}</strong>
              <small>
                Villages {chapterSkin.subtitle}
                {prestige.level > 0 ? ` · Prestige ${prestige.level}` : ''}
              </small>
            </div>
          </div>

          <div className="royal-slot-title">
            <GameIcon variant="spark" size="md" />
            <div>
              <p>Machine royale</p>
              <h2>Coffre Royal</h2>
            </div>
          </div>

          <div className={`royal-slot-potions ${activePotionItems.length === 0 ? 'is-empty' : ''}`}>
            {activePotionItems.length > 0 ? (
              activePotionItems.map(({ potion, remainingMs }) => (
                <motion.span
                  className={`royal-potion-chip ${potion.tone}`}
                  key={potion.id}
                  initial={{ opacity: 0, y: 8, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                >
                  <span aria-hidden="true">{potion.icon}</span>
                  <strong>{potion.shortName}</strong>
                  <em>{formatPotionTime(remainingMs)}</em>
                </motion.span>
              ))
            ) : (
              <span>Aucune potion active</span>
            )}
          </div>
        </header>

        {activeMachineEvent && machineEventDefinition ? (
          <motion.div
            className={`royal-event-card machine-event-${activeMachineEvent.eventId} ${
              machineEventReady ? 'is-ready' : ''
            }`}
            key={activeMachineEvent.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
          >
            <div className="royal-event-top">
              <div>
                <span>Évènement de machine</span>
                <h3>
                  <span aria-hidden="true">{machineEventDefinition.icon}</span>
                  {machineEventDefinition.name}
                </h3>
              </div>
              <strong>{formatMachineEventTime(activeMachineEvent.endsAt - now)}</strong>
            </div>

            <div className="royal-event-meter" aria-label="Progression évènement de machine">
              <motion.span
                className="royal-event-meter-fill"
                initial={false}
                animate={{
                  width: `${Math.min(100, (machineMilestoneProgress / machineMilestoneTarget) * 100)}%`,
                  boxShadow: machineEventReady
                    ? '0 0 28px rgba(255, 207, 70, 0.9)'
                    : '0 0 18px rgba(255, 207, 70, 0.48)',
                }}
                transition={{ type: 'spring', stiffness: 170, damping: 20 }}
              />
              <motion.span
                className="royal-event-meter-spark"
                key={harvestGainKey}
                initial={{ opacity: 0, scale: 0.4, x: '-20%' }}
                animate={{
                  opacity: harvestGainKey ? [0, 1, 0] : 0,
                  scale: [0.4, 1.35, 1],
                  x: ['-20%', '45%', '96%'],
                }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
              >
                {activeMachineEvent.lastGain?.points ? `+${activeMachineEvent.lastGain.points}` : ''}
              </motion.span>
            </div>

            <div className="royal-event-bottom">
              <div>
                <span>
                  {activeMachineEvent.points.toLocaleString('fr-FR')} /{' '}
                  {(nextMachineMilestone?.points ?? activeMachineEvent.points).toLocaleString('fr-FR')} pts
                </span>
                <strong>
                  {nextMachineMilestone
                    ? `Niveau ${nextMachineMilestone.level} · ${getRewardLabel(
                        nextMachineMilestone.reward,
                        villageLevel,
                      )}`
                    : 'Festival terminé'}
                </strong>
              </div>
              {nextMachineMilestone ? (
                <motion.button
                  className="royal-event-claim"
                  type="button"
                  onClick={() => claimMachineEventMilestone(nextMachineMilestone.points)}
                  disabled={!machineEventReady}
                  whileHover={machineEventReady ? { scale: 1.03, y: -2 } : undefined}
                  whileTap={machineEventReady ? { scale: 0.96 } : undefined}
                >
                  {machineEventReady ? 'Récupérer' : 'Verrouillé'}
                </motion.button>
              ) : null}
            </div>
          </motion.div>
        ) : null}

        <div className="royal-slot-stage">
          <div className="royal-slot-badge">Aligne les trésors</div>

          <motion.div
            className={`royal-slot-reels ${hasTriple ? 'has-win' : ''} ${
              hasBombEffect && !isBombProtected ? 'has-bomb-blast' : ''
            }`}
            aria-live="polite"
            layout
          >
            {displaySymbols.map((symbol, index) => {
              const isRolling = isSpinning && index >= revealedReels

              return (
                <motion.div
                  className={`royal-slot-reel ${symbolTone[symbol]} ${isRolling ? 'is-spinning' : ''} ${
                    hasTriple ? 'is-winning' : ''
                  } ${isSpinning && index < revealedReels ? 'is-revealed' : ''}`}
                  key={`${symbol}-${index}-${isSpinning ? 'spin' : 'rest'}`}
                  animate={
                    isRolling
                      ? { y: [0, -12, 12, 0], rotate: [0, -2, 2, 0] }
                      : hasTriple
                        ? { scale: [1, 1.08, 1], y: [0, -6, 0] }
                        : { scale: 1, y: 0 }
                  }
                  transition={{
                    duration: isRolling ? 0.22 : 0.5,
                    repeat: isRolling ? Infinity : 0,
                  }}
                >
                  <span className="royal-symbol-orbit" />
                  <span className="royal-symbol" aria-label={symbolLabels[symbol]}>
                    <GameIcon variant={symbol} size="xl" />
                  </span>
                  <span className="royal-symbol-name">{symbolLabels[symbol]}</span>
                </motion.div>
              )
            })}
          </motion.div>

          <AnimatePresence>
            {bombEffect ? (
              <motion.div
                className={`royal-bomb-effect ${isBombProtected ? 'is-protected' : 'is-destructive'}`}
                key={`${lastResult?.createdAt}-${bombEffect.kind}`}
                initial={{ opacity: 0, scale: 0.74, y: 12 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.74, 1.08, 1, 0.95],
                  y: [12, 0, 0, -10],
                }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 1.65, times: [0, 0.2, 0.72, 1] }}
              >
                <GameIcon variant={isBombProtected ? 'shield' : 'bomb'} size="xl" />
                <strong>
                  {isBombProtected
                    ? 'Protégé'
                    : bombEffect.kind === 'village'
                      ? 'Village détruit'
                      : 'Bâtiment détruit'}
                </strong>
                <span>
                  {isBombProtected
                    ? 'Bouclier brisé'
                    : bombEffect.kind === 'village'
                      ? 'Tout repart à zéro'
                      : 'Niveau remis à 0'}
                </span>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <motion.button
          className="royal-spin-button"
          type="button"
          onClick={handleSpin}
          disabled={spins < machineMultiplier || isSpinning}
          whileHover={spins >= machineMultiplier && !isSpinning ? { scale: 1.03, y: -2 } : undefined}
          whileTap={spins >= machineMultiplier && !isSpinning ? { scale: 0.96, y: 5 } : undefined}
        >
          <GameIcon variant="lightning" size="sm" />
          {isSpinning ? 'Ça tourne...' : `Lancer x${machineMultiplier}`}
        </motion.button>

        <div className="royal-multiplier-panel" aria-label="Multiplicateur de mise">
          <button
            className="royal-multiplier-step"
            type="button"
            onClick={() => nudgeMultiplier(-1)}
            disabled={isSpinning || selectedMultiplierIndex <= 0}
            aria-label="Mise précédente"
          >
            -
          </button>
          <div className="royal-multiplier-current">
            <span>Mise</span>
            <strong>x{machineMultiplier}</strong>
            <small>
              Coût : {machineMultiplier} tour{machineMultiplier > 1 ? 's' : ''}
            </small>
          </div>
          <button
            className="royal-multiplier-step"
            type="button"
            onClick={() => nudgeMultiplier(1)}
            disabled={isSpinning || selectedMultiplierIndex >= MACHINE_MULTIPLIERS.length - 1}
            aria-label="Mise suivante"
          >
            +
          </button>
          <div className="royal-multiplier-shortcuts">
            {shortcutMultipliers.map((shortcut) => (
              <button
                className={`royal-multiplier-shortcut ${machineMultiplier === shortcut.value ? 'is-active' : ''}`}
                key={shortcut.label}
                type="button"
                onClick={() => selectMultiplier(shortcut.value)}
                disabled={isSpinning}
              >
                {shortcut.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          className="royal-result-box"
          key={statusMessage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p>{statusMessage}</p>
          <span>
            {isSpinning
              ? symbolStrip
              : bombEffect
                ? isBombProtected
                  ? 'Bouclier brisé'
                  : 'Explosion !'
                : hasTriple
                  ? 'Triple alignement !'
                  : 'Sauvegarde automatique'}
          </span>
        </motion.div>
      </section>
    </GameCard>
  )
}
