import { motion } from 'framer-motion'
import { getSeasonDefinition, getSeasonTimeLeftLabel } from '../lib/seasons'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import RewardPills from './ui/RewardPills'
import SectionTitle from './ui/SectionTitle'

interface SeasonPassProps {
  now: number
}

export default function SeasonPass({ now }: SeasonPassProps) {
  const activeSeason = useGameStore((state) => state.activeSeason)
  const villageLevel = useGameStore((state) => state.villageLevel)
  const claimSeasonTier = useGameStore((state) => state.claimSeasonTier)
  const definition = getSeasonDefinition(activeSeason.seasonId)
  const claimedCount = activeSeason.claimedTiers.length
  const readyCount = definition.tiers.filter(
    (tier) => activeSeason.points >= tier.points && !activeSeason.claimedTiers.includes(tier.tier),
  ).length
  const nextTier =
    definition.tiers.find(
      (tier) => activeSeason.points < tier.points || !activeSeason.claimedTiers.includes(tier.tier),
    ) ?? definition.tiers[definition.tiers.length - 1]
  const previousTierPoints =
    definition.tiers
      .filter((tier) => tier.points < nextTier.points)
      .at(-1)?.points ?? 0
  const tierProgress = Math.max(0, activeSeason.points - previousTierPoints)
  const tierMax = Math.max(1, nextTier.points - previousTierPoints)

  return (
    <details className="quest-accordion season-accordion" open>
      <summary className="quest-section-heading season-accordion-heading">
        <div>
          <strong>Saison</strong>
          <span>
            {definition.name} · {getSeasonTimeLeftLabel(activeSeason, now)} restants
          </span>
        </div>
        <em>{readyCount > 0 ? `${readyCount} prêt${readyCount > 1 ? 's' : ''}` : `${claimedCount}/${definition.tiers.length}`}</em>
      </summary>

      <GameCard className={`season-pass ${definition.tone}`} variant="quest">
        <SectionTitle
          eyebrow="Saison 30 jours"
          title={definition.name}
          icon={<span className="season-title-icon">{definition.icon}</span>}
        />

        <div className="season-hero">
          <div className="season-orb" aria-hidden="true">
            <GameIcon variant="artifact" size="xl" />
          </div>
          <div>
            <p className="eyebrow">Piste gratuite</p>
            <h3>{definition.subtitle}</h3>
            <p>
              Les actions du jeu donnent des points de saison. Tous les 30 jours, une des deux saisons est choisie et la
              piste repart à zéro.
            </p>
          </div>
        </div>

        <div className="season-progress">
          <div>
            <span>Progression</span>
            <strong>{activeSeason.points.toLocaleString('fr-FR')} pts</strong>
          </div>
          <ProgressBar value={tierProgress} max={tierMax} label="Progression de saison" />
          <small>
            Prochain palier : {nextTier.tier} à {nextTier.points.toLocaleString('fr-FR')} pts
          </small>
        </div>

        <div className="season-tier-list">
          {definition.tiers.map((tier, index) => {
            const claimed = activeSeason.claimedTiers.includes(tier.tier)
            const ready = activeSeason.points >= tier.points && !claimed

            return (
              <motion.article
                className={`season-tier ${ready ? 'can-claim' : ''} ${claimed ? 'is-claimed' : ''}`}
                key={tier.tier}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.025 }}
              >
                <span className="season-tier-rank">{tier.tier}</span>
                <div>
                  <strong>{tier.points.toLocaleString('fr-FR')} pts</strong>
                  <RewardPills reward={tier.reward} villageLevel={villageLevel} />
                </div>
                <motion.button
                  className="secondary-button claim-button"
                  type="button"
                  onClick={() => claimSeasonTier(tier.tier)}
                  disabled={!ready}
                  whileHover={ready ? { scale: 1.03 } : undefined}
                  whileTap={ready ? { scale: 0.96 } : undefined}
                >
                  {claimed ? 'Pris' : ready ? 'Réclamer' : '...'}
                </motion.button>
              </motion.article>
            )
          })}
        </div>
      </GameCard>
    </details>
  )
}
