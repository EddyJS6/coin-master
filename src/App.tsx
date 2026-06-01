import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Achievements from './components/Achievements'
import Artifacts from './components/Artifacts'
import AudioControls from './components/AudioControls'
import CardCollection from './components/CardCollection'
import Chests from './components/Chests'
import DailyChest from './components/DailyChest'
import DailyMissions from './components/DailyMissions'
import DailyRewards from './components/DailyRewards'
import EventPanel from './components/EventPanel'
import FlashEventBubble from './components/FlashEventBubble'
import GemMineMiniGame from './components/GemMineMiniGame'
import GlobalProgress from './components/GlobalProgress'
import HeaderStats from './components/HeaderStats'
import HappyBalloonsMiniGame from './components/HappyBalloonsMiniGame'
import KingWheel from './components/KingWheel'
import MiniGameBadge from './components/MiniGameBadge'
import Potions from './components/Potions'
import Prestige from './components/Prestige'
import RewardWheel from './components/RewardWheel'
import RoyalTree from './components/RoyalTree'
import SeasonPass from './components/SeasonPass'
import Shop from './components/Shop'
import SlotMachine from './components/SlotMachine'
import Village from './components/Village'
import AnimatedModal from './components/ui/AnimatedModal'
import GameIcon from './components/ui/GameIcon'
import RewardToast from './components/ui/RewardToast'
import { useGameStore } from './store/gameStore'

type GameTab =
  | 'machine'
  | 'village'
  | 'progress'
  | 'quests'
  | 'chests'
  | 'collection'
  | 'event'
  | 'tree'
  | 'prestige'
  | 'artifacts'
  | 'mini-game'
  | 'potions'
  | 'shop'
  | 'achievements'

const tabs: Array<{
  id: GameTab
  label: string
  icon: Parameters<typeof GameIcon>[0]['variant']
}> = [
  { id: 'machine', label: 'Machine', icon: 'lightning' },
  { id: 'village', label: 'Village', icon: 'castle' },
  { id: 'progress', label: 'Progression', icon: 'progress' },
  { id: 'quests', label: 'Quêtes', icon: 'quest' },
  { id: 'chests', label: 'Coffres', icon: 'chest' },
  { id: 'collection', label: 'Collection', icon: 'card' },
  { id: 'event', label: 'Évènement', icon: 'event' },
  { id: 'tree', label: 'Arbre', icon: 'tree' },
  { id: 'prestige', label: 'Prestige', icon: 'prestige' },
  { id: 'artifacts', label: 'Artefacts', icon: 'artifact' },
  { id: 'potions', label: 'Potions', icon: 'potion' },
  { id: 'shop', label: 'Boutique', icon: 'shop' },
  { id: 'achievements', label: 'Succès', icon: 'trophy' },
]

export default function App() {
  const [now, setNow] = useState(Date.now())
  const [activeTab, setActiveTab] = useState<GameTab>('machine')
  const activeMiniGame = useGameStore((state) => state.activeMiniGame)
  const syncSpinRegen = useGameStore((state) => state.syncSpinRegen)
  const resetSave = useGameStore((state) => state.resetSave)

  useEffect(() => {
    syncSpinRegen()

    const timer = window.setInterval(() => {
      const nextNow = Date.now()
      setNow(nextNow)
      syncSpinRegen(nextNow)
    }, 1000)

    return () => window.clearInterval(timer)
  }, [syncSpinRegen])

  return (
    <div className="app-shell">
      <RewardToast />
      <AnimatedModal />
      <AudioControls />
      <MiniGameBadge now={now} onOpen={() => setActiveTab('mini-game')} />
      <FlashEventBubble now={now} />
      <RewardWheel now={now} />
      <KingWheel now={now} />
      <HeaderStats now={now} />

      <nav className="game-tabs" aria-label="Menu principal">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id

          return (
            <motion.button
              className={`game-tab ${isActive ? 'is-active' : ''}`}
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={isActive}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ y: 2, scale: 0.96 }}
            >
              <GameIcon variant={tab.icon} size="sm" />
              <span>{tab.label}</span>
            </motion.button>
          )
        })}
      </nav>

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            className={`tab-page tab-page-${activeTab}`}
            key={activeTab}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            {activeTab === 'machine' ? <SlotMachine now={now} /> : null}
            {activeTab === 'village' ? <Village /> : null}
            {activeTab === 'progress' ? <GlobalProgress /> : null}
            {activeTab === 'quests' ? (
              <div className="tab-grid tab-grid-quests">
                <DailyRewards now={now} />
                <DailyMissions />
                <SeasonPass now={now} />
              </div>
            ) : null}
            {activeTab === 'chests' ? (
              <div className="tab-grid tab-grid-chests">
                <DailyChest now={now} />
                <Chests />
              </div>
            ) : null}
            {activeTab === 'collection' ? <CardCollection /> : null}
            {activeTab === 'event' ? <EventPanel now={now} /> : null}
            {activeTab === 'tree' ? <RoyalTree now={now} /> : null}
            {activeTab === 'prestige' ? <Prestige /> : null}
            {activeTab === 'artifacts' ? <Artifacts /> : null}
            {activeTab === 'mini-game' ? (
              <div className="tab-grid tab-grid-mini-game">
                {activeMiniGame?.eventId === 'gem-mine' ? (
                  <GemMineMiniGame now={now} />
                ) : (
                  <HappyBalloonsMiniGame now={now} />
                )}
              </div>
            ) : null}
            {activeTab === 'potions' ? <Potions now={now} /> : null}
            {activeTab === 'shop' ? <Shop /> : null}
            {activeTab === 'achievements' ? <Achievements /> : null}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="app-footer">
        <button className="reset-button" type="button" onClick={resetSave}>
          Réinitialiser
        </button>
      </footer>
    </div>
  )
}
