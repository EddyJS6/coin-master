import { motion } from 'framer-motion'
import {
  formatPotionTime,
  getPotionRemainingMs,
 potionDefinitions,
} from '../lib/potions'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import SectionTitle from './ui/SectionTitle'

interface PotionsProps {
  now: number
}

export default function Potions({ now }: PotionsProps) {
  const potions = useGameStore((state) => state.potions)
  const activePotions = useGameStore((state) => state.activePotions)
  const usePotion = useGameStore((state) => state.usePotion)

  return (
    <GameCard className="potions-panel" variant="treasure">
      <SectionTitle
        eyebrow="Inventaire magique"
        title="Potions"
        icon={<GameIcon variant="potion" size="md" />}
      />

      <div className="potion-grid">
        {potionDefinitions.map((potion, index) => {
          const quantity = potions[potion.id]
          const remainingMs = getPotionRemainingMs(activePotions, potion.id, now)
          const isActive = remainingMs > 0
          const canUse = quantity > 0

          return (
            <motion.article
              className={`potion-card ${potion.tone} ${isActive ? 'is-active' : ''}`}
              key={potion.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <div className="potion-flask" aria-hidden="true">
                <span>{potion.icon}</span>
              </div>
              <div className="potion-copy">
                <div>
                  <p className="eyebrow">{isActive ? `Actif ${formatPotionTime(remainingMs)}` : `x${quantity}`}</p>
                  <h3>{potion.name}</h3>
                </div>
                <p>{potion.description}</p>
              </div>
              <motion.button
                className="secondary-button treasure-button"
                type="button"
                onClick={() => usePotion(potion.id)}
                disabled={!canUse}
                whileHover={canUse ? { scale: 1.03 } : undefined}
                whileTap={canUse ? { scale: 0.96 } : undefined}
              >
                <GameIcon variant="potion" size="sm" />
                {isActive ? 'Relancer' : 'Utiliser'}
              </motion.button>
            </motion.article>
          )
        })}
      </div>
    </GameCard>
  )
}
