import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import {
  CARD_EXCHANGE_DUST_TARGET,
  KING_TOKEN_DUST_TARGET,
  albums,
  countOwnedCards,
  getAlbumRewardMultiplier,
  getCardsByAlbum,
  rarityLabels,
} from '../lib/cards'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import SectionTitle from './ui/SectionTitle'

export default function CardCollection() {
  const [hideCompleted, setHideCompleted] = useState(false)
  const [expandedAlbums, setExpandedAlbums] = useState<Record<string, boolean>>({})
  const collection = useGameStore((state) => state.cards)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const starDust = useGameStore((state) => state.starDust)
  const kingTokenDustProgress = useGameStore((state) => state.kingTokenDustProgress)
  const cardExchangeTokens = useGameStore((state) => state.cardExchangeTokens)
  const claimedAlbumRewards = useGameStore((state) => state.claimedAlbumRewards)
  const claimAlbumReward = useGameStore((state) => state.claimAlbumReward)
  const exchangeCard = useGameStore((state) => state.exchangeCard)
  const ownedCards = useMemo(() => countOwnedCards(collection), [collection])
  const albumStats = useMemo(
    () =>
      albums.map((album, order) => {
        const albumCards = getCardsByAlbum(album.id)
        const ownedUniqueCards = albumCards.filter((card) => (collection[card.id] ?? 0) > 0).length

        return {
          album,
          albumCards,
          cardsToComplete: albumCards.length,
          ownedUniqueCards,
          completed: ownedUniqueCards >= albumCards.length,
          order,
        }
      }),
    [collection],
  )
  const visibleAlbumStats = useMemo(
    () =>
      albumStats
        .filter((albumStat) => !hideCompleted || !albumStat.completed)
        .sort((firstAlbum, secondAlbum) => {
          if (secondAlbum.ownedUniqueCards !== firstAlbum.ownedUniqueCards) {
            return secondAlbum.ownedUniqueCards - firstAlbum.ownedUniqueCards
          }

          return firstAlbum.order - secondAlbum.order
        }),
    [albumStats, hideCompleted],
  )

  return (
    <GameCard className="collection-panel">
      <SectionTitle
        eyebrow={`${ownedCards} cartes possédées · ${starDust}/${CARD_EXCHANGE_DUST_TARGET} échange · ${kingTokenDustProgress}/${KING_TOKEN_DUST_TARGET} roi · ${cardExchangeTokens} jeton${cardExchangeTokens > 1 ? 's' : ''} d'échange`}
        title="Albums de cartes"
        icon={<GameIcon variant="card" size="md" />}
        aside={
          <label className="collection-filter">
            <input
              type="checkbox"
              checked={hideCompleted}
              onChange={(event) => setHideCompleted(event.target.checked)}
            />
            <span>Masquer terminées</span>
          </label>
        }
      />

      <div className="stardust-panel">
        <div>
          <span aria-hidden="true">✦</span>
          <strong>Poussière d'étoiles</strong>
          <p>
            Les doublons remplissent deux jauges : 1 000 poussières donnent 1 jeton d'échange, 2 000 poussières donnent
            1 jeton du Roi.
          </p>
        </div>
        <div className="stardust-bars">
          <div>
            <strong>Échange de carte</strong>
            <em>
              {starDust}/{CARD_EXCHANGE_DUST_TARGET}
            </em>
          </div>
          <ProgressBar value={starDust} max={CARD_EXCHANGE_DUST_TARGET} label="Jauge de jeton d'échange" />
          <div>
            <strong>Jeton du Roi</strong>
            <em>
              {kingTokenDustProgress}/{KING_TOKEN_DUST_TARGET}
            </em>
          </div>
          <ProgressBar value={kingTokenDustProgress} max={KING_TOKEN_DUST_TARGET} label="Jauge de jeton du Roi" />
        </div>
      </div>

      <div className="album-stack">
        {visibleAlbumStats.map(({ album, albumCards, cardsToComplete, ownedUniqueCards, completed }, albumIndex) => {
          const claimed = claimedAlbumRewards.includes(album.id)
          const canClaim = completed && !claimed
          const rewardMultiplier = getAlbumRewardMultiplier(album.id)
          const rewardSpins = 750 * rewardMultiplier
          const rewardCoins = 90_000 * villageLevel * rewardMultiplier
          const rewardChests = 3 * rewardMultiplier
          const rewardPotions = Math.min(5, 5 * rewardMultiplier)
          const expanded = expandedAlbums[album.id] ?? albumIndex === 0

          return (
            <motion.section
              className={`album-panel ${album.tone} ${completed ? 'is-complete' : ''} ${
                expanded ? 'is-expanded' : 'is-collapsed'
              }`}
              key={album.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: albumIndex * 0.04 }}
            >
              <div className="album-header">
                <button
                  className="album-fold-button"
                  type="button"
                  onClick={() =>
                    setExpandedAlbums((current) => ({
                      ...current,
                      [album.id]: !expanded,
                    }))
                  }
                  aria-expanded={expanded}
                  aria-label={`${expanded ? 'Plier' : 'Déplier'} ${album.name}`}
                >
                  <span>{expanded ? '-' : '+'}</span>
                </button>

                <div className="album-crest" aria-hidden="true">
                  <span>{album.icon}</span>
                </div>
                <div>
                  <p className="eyebrow">Album {albums.findIndex((item) => item.id === album.id) + 1}</p>
                  <h3>{album.name}</h3>
                  <p>{album.subtitle}</p>
                </div>
                <div className="album-reward">
                  <strong>{ownedUniqueCards}/{cardsToComplete}</strong>
                  <span>
                    +{rewardSpins.toLocaleString('fr-FR')} tours · +{rewardChests} coffres · +{rewardPotions} potions ·{' '}
                    +{rewardCoins.toLocaleString('fr-FR')} pièces
                  </span>
                  <motion.button
                    className="secondary-button treasure-button"
                    type="button"
                    onClick={() => claimAlbumReward(album.id)}
                    disabled={!canClaim}
                    whileHover={canClaim ? { scale: 1.03 } : undefined}
                    whileTap={canClaim ? { scale: 0.96 } : undefined}
                  >
                    <GameIcon variant="trophy" size="sm" />
                    {claimed ? 'Réclamé' : canClaim ? 'Réclamer' : 'À compléter'}
                  </motion.button>
                </div>
              </div>

              <ProgressBar value={ownedUniqueCards} max={cardsToComplete} label={`Progression ${album.name}`} />

              {expanded ? (
                <div className="album-card-grid">
                  {albumCards.map((card, cardIndex) => {
                    const quantity = collection[card.id] ?? 0
                    const isOwned = quantity > 0

                    return (
                      <motion.article
                        className={`album-card rarity-${card.rarity} ${isOwned ? 'owned' : 'locked'}`}
                        key={card.id}
                        initial={{ opacity: 0, rotateY: -24, y: 16 }}
                        animate={{ opacity: 1, rotateY: 0, y: 0 }}
                        transition={{ delay: cardIndex * 0.018, type: 'spring', stiffness: 170, damping: 18 }}
                        whileHover={isOwned ? { y: -7, rotate: -1.2 } : { y: -2 }}
                      >
                        <span className="card-shine" aria-hidden="true" />
                        <div className="album-card-art" aria-hidden="true">
                          <span>{isOwned ? card.icon : '?'}</span>
                        </div>
                        <div>
                          <p>{rarityLabels[card.rarity]}</p>
                          <h4>{card.name}</h4>
                        </div>
                        <strong>{isOwned ? `x${quantity}` : 'Verrouillée'}</strong>
                        {!isOwned ? (
                          <motion.button
                            className="secondary-button card-exchange-button"
                            type="button"
                            onClick={() => exchangeCard(card.id)}
                            disabled={cardExchangeTokens <= 0}
                            whileHover={cardExchangeTokens > 0 ? { scale: 1.03 } : undefined}
                            whileTap={cardExchangeTokens > 0 ? { scale: 0.96 } : undefined}
                          >
                            Échanger
                          </motion.button>
                        ) : null}
                      </motion.article>
                    )
                  })}
                </div>
              ) : null}
            </motion.section>
          )
        })}
      </div>

      {visibleAlbumStats.length === 0 ? (
        <div className="collection-empty-state">
          <GameIcon variant="trophy" size="md" />
          <strong>Toutes les collections terminées sont masquées.</strong>
        </div>
      ) : null}
    </GameCard>
  )
}
