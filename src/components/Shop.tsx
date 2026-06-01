import { motion } from 'framer-motion'
import { CHEST_RARITIES, chestDefinitions, chestRarityLabels, getChestCost } from '../lib/chests'
import { getPotionCost, potionDefinitions } from '../lib/potions'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import SectionTitle from './ui/SectionTitle'

export default function Shop() {
  const coins = useGameStore((state) => state.coins)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const purchaseCounts = useGameStore((state) => state.potionPurchaseCounts)
  const buyPotion = useGameStore((state) => state.buyPotion)
  const buyChest = useGameStore((state) => state.buyChest)

  return (
    <GameCard className="shop-panel" variant="treasure">
      <SectionTitle
        eyebrow="Marché royal"
        title="Boutique"
        icon={<GameIcon variant="shop" size="md" />}
      />

      <div className="shop-subsection">
        <h3>Coffres</h3>
        <div className="shop-grid">
          {CHEST_RARITIES.map((rarity, index) => {
            const definition = chestDefinitions[rarity]
            const cost = getChestCost(rarity, villageLevel)
            const canBuy = coins >= cost

            return (
              <motion.article
                className={`shop-card ${definition.tone}`}
                key={rarity}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
              >
                <div className="shop-potion-art" aria-hidden="true">
                  <span>{definition.icon}</span>
                </div>
                <div>
                  <p className="eyebrow">{chestRarityLabels[rarity]} · coût x village {villageLevel}</p>
                  <h3>{definition.name}</h3>
                  <p>{definition.content}</p>
                </div>
                <motion.button
                  className="secondary-button treasure-button"
                  type="button"
                  onClick={() => buyChest(rarity)}
                  disabled={!canBuy}
                  whileHover={canBuy ? { scale: 1.03 } : undefined}
                  whileTap={canBuy ? { scale: 0.96 } : undefined}
                >
                  <GameIcon variant="coin" size="sm" />
                  {cost.toLocaleString('fr-FR')}
                </motion.button>
              </motion.article>
            )
          })}
        </div>
      </div>

      <div className="shop-subsection">
        <h3>Potions</h3>
        <div className="shop-grid">
        {potionDefinitions.map((potion, index) => {
          const cost = getPotionCost(potion.id, purchaseCounts[potion.id], villageLevel)
          const canBuy = coins >= cost

          return (
            <motion.article
              className={`shop-card ${potion.tone}`}
              key={potion.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
            >
              <div className="shop-potion-art" aria-hidden="true">
                <span>{potion.icon}</span>
              </div>
              <div>
                <p className="eyebrow">Achat #{purchaseCounts[potion.id] + 1} · coût x racine village</p>
                <h3>{potion.name}</h3>
                <p>{potion.description}</p>
              </div>
              <motion.button
                className="secondary-button treasure-button"
                type="button"
                onClick={() => buyPotion(potion.id)}
                disabled={!canBuy}
                whileHover={canBuy ? { scale: 1.03 } : undefined}
                whileTap={canBuy ? { scale: 0.96 } : undefined}
              >
                <GameIcon variant="coin" size="sm" />
                {cost.toLocaleString('fr-FR')}
              </motion.button>
            </motion.article>
          )
        })}
        </div>
      </div>
    </GameCard>
  )
}
