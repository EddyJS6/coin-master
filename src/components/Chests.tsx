import { motion } from 'framer-motion'
import { CHEST_RARITIES, chestDefinitions, chestRarityLabels } from '../lib/chests'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import SectionTitle from './ui/SectionTitle'

export default function Chests() {
  const chests = useGameStore((state) => state.chests)
  const openChest = useGameStore((state) => state.openChest)
  const openAllChests = useGameStore((state) => state.openAllChests)
  const totalChests = Object.values(chests).reduce((total, quantity) => total + quantity, 0)

  return (
    <GameCard className="loot-panel compact-panel" variant="treasure">
      <SectionTitle
        eyebrow={`${totalChests} en réserve`}
        title="Coffres bonus"
        icon={<GameIcon variant="chest" size="md" />}
      />

      <div className="chest-rarity-grid">
        {CHEST_RARITIES.map((rarity, index) => {
          const definition = chestDefinitions[rarity]
          const quantity = chests[rarity]

          return (
            <motion.article
              className={`chest-rarity-card ${definition.tone}`}
              key={rarity}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              <div className="chest-rarity-art" aria-hidden="true">
                <span>{definition.icon}</span>
              </div>
              <div>
                <p className="eyebrow">{chestRarityLabels[rarity]}</p>
                <h3>{definition.name}</h3>
                <strong>x{quantity}</strong>
              </div>
              <motion.button
                className="secondary-button treasure-button"
                type="button"
                onClick={() => openChest(rarity)}
                disabled={quantity <= 0}
                whileHover={quantity > 0 ? { scale: 1.03 } : undefined}
                whileTap={quantity > 0 ? { scale: 0.96 } : undefined}
              >
                <GameIcon variant="spark" size="sm" />
                Ouvrir
              </motion.button>
            </motion.article>
          )
        })}
      </div>

      <motion.button
        className="secondary-button wide-button open-all-chests-button"
        type="button"
        onClick={openAllChests}
        disabled={totalChests <= 0}
        whileHover={totalChests > 0 ? { scale: 1.03 } : undefined}
        whileTap={totalChests > 0 ? { scale: 0.96 } : undefined}
      >
        <GameIcon variant="chest" size="sm" />
        Ouvrir tous les coffres
      </motion.button>

    </GameCard>
  )
}
