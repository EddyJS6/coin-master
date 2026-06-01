import { LEGENDARY_PITY_TARGET, KING_TOKEN_DUST_TARGET, CARD_EXCHANGE_DUST_TARGET, albums, getCardsByAlbum } from '../lib/cards'
import { KING_TOKEN_SPIN_TARGET } from '../lib/kingWheel'
import { BUILDING_MAX_LEVEL, buildings } from '../lib/gameLogic'
import { getBossCurrentHp, getBossForVillage } from '../lib/bosses'
import { getAchievements } from '../lib/achievements'
import { getEventDefinition } from '../lib/events'
import { getMachineEventDefinition } from '../lib/machineEvents'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import SectionTitle from './ui/SectionTitle'

function formatNumber(value: number): string {
  return value.toLocaleString('fr-FR')
}

export default function GlobalProgress() {
  const state = useGameStore()
  const activeBoss = getBossForVillage(state.villageLevel)
  const bossHp = activeBoss ? getBossCurrentHp(state.bossHp, activeBoss) : 0
  const buildingProgress = buildings.reduce((total, building) => total + state.buildingLevels[building.id], 0)
  const buildingMax = buildings.length * BUILDING_MAX_LEVEL
  const readyAchievements = getAchievements().filter(
    (achievement) =>
      state.achievementStats[achievement.category] >= achievement.target &&
      !state.claimedAchievements.includes(achievement.id),
  )
  const closestAlbums = albums
    .map((album) => {
      const albumCards = getCardsByAlbum(album.id)
      const owned = albumCards.filter((card) => (state.cards[card.id] ?? 0) > 0).length

      return {
        album,
        owned,
        total: albumCards.length,
        missing: albumCards.length - owned,
      }
    })
    .sort((first, second) => first.missing - second.missing || second.owned - first.owned)
    .slice(0, 4)
  const eventDefinition = getEventDefinition(state.activeEvent.eventId)
  const nextEventMilestone = eventDefinition.milestones.find(
    (milestone) =>
      milestone.points > state.activeEvent.points &&
      !state.activeEvent.claimedMilestones.includes(milestone.points),
  )
  const machineEventDefinition = state.activeMachineEvent
    ? getMachineEventDefinition(state.activeMachineEvent.eventId)
    : null
  const nextMachineMilestone =
    state.activeMachineEvent && machineEventDefinition
      ? machineEventDefinition.milestones.find(
          (milestone) =>
            milestone.points > state.activeMachineEvent!.points &&
            !state.activeMachineEvent!.claimedMilestones.includes(milestone.points),
        )
      : null
  const totalChests = Object.values(state.chests).reduce((total, quantity) => total + quantity, 0)

  return (
    <GameCard className="global-progress-panel game-card-treasure">
      <SectionTitle
        eyebrow={`Village ${state.villageLevel} · ${readyAchievements.length} succès prêts · ${totalChests} coffres`}
        title="Progression globale"
        icon={<GameIcon variant="progress" size="md" />}
      />

      <div className="global-progress-grid">
        <section className="progress-card progress-card-wide">
          <div className="progress-card-heading">
            <GameIcon variant="castle" size="md" />
            <div>
              <span>Village actuel</span>
              <strong>Niveau {state.villageLevel}</strong>
            </div>
          </div>
          <ProgressBar value={buildingProgress} max={buildingMax} label="Progression du village" />
          <p>{buildingProgress}/{buildingMax} niveaux de bâtiments construits.</p>
        </section>

        <section className="progress-card">
          <div className="progress-card-heading">
            <GameIcon variant="boss" size="md" />
            <div>
              <span>Boss</span>
              <strong>{activeBoss ? activeBoss.name : 'Aucun boss actif'}</strong>
            </div>
          </div>
          {activeBoss ? (
            <>
              <ProgressBar value={activeBoss.maxHp - bossHp} max={activeBoss.maxHp} label="Progression boss" />
              <p>{formatNumber(bossHp)} PV restants avant le village suivant.</p>
            </>
          ) : (
            <p>Le prochain boss arrive au prochain palier multiple de 5.</p>
          )}
        </section>

        <section className="progress-card">
          <div className="progress-card-heading">
            <GameIcon variant="kingToken" size="md" />
            <div>
              <span>Jeton du Roi</span>
              <strong>{state.kingTokens} disponible{state.kingTokens > 1 ? 's' : ''}</strong>
            </div>
          </div>
          <ProgressBar value={state.kingTokenSpinProgress} max={KING_TOKEN_SPIN_TARGET} label="Progression spin jeton du Roi" />
          <p>{formatNumber(KING_TOKEN_SPIN_TARGET - state.kingTokenSpinProgress)} spins avant le prochain jeton par machine.</p>
        </section>

        <section className="progress-card">
          <div className="progress-card-heading">
            <GameIcon variant="cardExchange" size="md" />
            <div>
              <span>Poussière</span>
              <strong>{state.cardExchangeTokens} échange</strong>
            </div>
          </div>
          <ProgressBar value={state.starDust} max={CARD_EXCHANGE_DUST_TARGET} label="Progression jeton d'échange" />
          <ProgressBar value={state.kingTokenDustProgress} max={KING_TOKEN_DUST_TARGET} label="Progression poussière Roi" />
          <p>{state.starDust}/{CARD_EXCHANGE_DUST_TARGET} échange · {state.kingTokenDustProgress}/{KING_TOKEN_DUST_TARGET} Roi.</p>
        </section>

        <section className="progress-card">
          <div className="progress-card-heading">
            <GameIcon variant="card" size="md" />
            <div>
              <span>Pity légendaire</span>
              <strong>{state.legendaryPityProgress}/{LEGENDARY_PITY_TARGET}</strong>
            </div>
          </div>
          <ProgressBar value={state.legendaryPityProgress} max={LEGENDARY_PITY_TARGET} label="Pity légendaire" />
          <p>À {LEGENDARY_PITY_TARGET} doublons légendaires, la prochaine légendaire est nouvelle si possible.</p>
        </section>

        <section className="progress-card">
          <div className="progress-card-heading">
            <GameIcon variant="event" size="md" />
            <div>
              <span>Évènements</span>
              <strong>{eventDefinition.name}</strong>
            </div>
          </div>
          <ProgressBar
            value={state.activeEvent.points}
            max={nextEventMilestone?.points ?? Math.max(1, state.activeEvent.points)}
            label="Prochain palier évènement"
          />
          <p>
            {nextEventMilestone
              ? `${nextEventMilestone.points - state.activeEvent.points} points avant le prochain palier.`
              : 'Tous les paliers de l’évènement éclair sont atteints.'}
          </p>
        </section>

        <section className="progress-card">
          <div className="progress-card-heading">
            <GameIcon variant="event" size="md" />
            <div>
              <span>Jauge machine</span>
              <strong>{machineEventDefinition?.name ?? 'Aucun évènement'}</strong>
            </div>
          </div>
          <ProgressBar
            value={state.activeMachineEvent?.points ?? 0}
            max={nextMachineMilestone?.points ?? Math.max(1, state.activeMachineEvent?.points ?? 1)}
            label="Prochain palier jauge"
          />
          <p>
            {nextMachineMilestone && state.activeMachineEvent
              ? `${nextMachineMilestone.points - state.activeMachineEvent.points} points avant le prochain palier.`
              : 'Aucun palier de jauge en attente.'}
          </p>
        </section>

        <section className="progress-card progress-card-wide">
          <div className="progress-card-heading">
            <GameIcon variant="card" size="md" />
            <div>
              <span>Collections proches</span>
              <strong>Objectifs prioritaires</strong>
            </div>
          </div>
          <div className="progress-album-list">
            {closestAlbums.map(({ album, owned, total }) => (
              <article key={album.id}>
                <span>{album.icon}</span>
                <div>
                  <strong>{album.name}</strong>
                  <ProgressBar value={owned} max={total} label={`Progression ${album.name}`} />
                </div>
                <em>{owned}/{total}</em>
              </article>
            ))}
          </div>
        </section>
      </div>
    </GameCard>
  )
}
