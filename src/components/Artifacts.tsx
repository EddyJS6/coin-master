import { motion } from 'framer-motion'
import {
  ARTIFACT_MAX_LEVEL,
  artifactDefinitions,
  getArtifactForgeCost,
  getArtifactLevel,
} from '../lib/artifacts'
import { useGameStore } from '../store/gameStore'
import GameCard from './ui/GameCard'
import GameIcon from './ui/GameIcon'
import ProgressBar from './ui/ProgressBar'
import SectionTitle from './ui/SectionTitle'

export default function Artifacts() {
  const artifacts = useGameStore((state) => state.artifacts)
  const artifactFragments = useGameStore((state) => state.artifactFragments)
  const forgeArtifact = useGameStore((state) => state.forgeArtifact)
  const unlocked = artifactDefinitions.filter((artifact) => getArtifactLevel(artifacts, artifact.id) > 0).length
  const totalLevels = artifactDefinitions.reduce(
    (total, artifact) => total + getArtifactLevel(artifacts, artifact.id),
    0,
  )
  const totalFragments = artifactDefinitions.reduce(
    (total, artifact) => total + (artifactFragments[artifact.id] ?? 0),
    0,
  )

  return (
    <GameCard className="artifacts-panel game-card-treasure">
      <SectionTitle
        eyebrow={`${unlocked}/${artifactDefinitions.length} artefacts · ${totalLevels} niveaux · ${totalFragments} fragments`}
        title="Artefacts"
        icon={<GameIcon variant="artifact" size="md" />}
      />

      <div className="artifact-summary">
        <div className="artifact-relic" aria-hidden="true">
          <span className="artifact-relic-glow" />
          <GameIcon variant="artifact" size="xl" />
        </div>
        <div>
          <p className="eyebrow">Forge permanente</p>
          <h3>Collecte des fragments, puis forge l'artefact exact que tu veux améliorer.</h3>
          <p>
            Les fragments tombent surtout dans les coffres, les boss, les quêtes et les saisons. Les niveaux sont
            conservés après prestige et montent jusqu'au niveau {ARTIFACT_MAX_LEVEL}.
          </p>
        </div>
      </div>

      <div className="artifact-grid">
        {artifactDefinitions.map((artifact) => {
          const level = getArtifactLevel(artifacts, artifact.id)
          const maxed = level >= artifact.maxLevel
          const locked = level <= 0
          const nextLevel = Math.min(artifact.maxLevel, level + 1)
          const forgeCost = getArtifactForgeCost(artifacts, artifact.id)
          const fragments = artifactFragments[artifact.id] ?? 0
          const canForge = !maxed && fragments >= forgeCost

          return (
            <motion.article
              className={`artifact-card ${artifact.tone} ${locked ? 'is-locked' : ''} ${maxed ? 'is-maxed' : ''}`}
              key={artifact.id}
              whileHover={{ y: -4 }}
            >
              <div className="artifact-card-top">
                <span className="artifact-icon" aria-hidden="true">
                  {artifact.icon}
                </span>
                <div>
                  <h3>{artifact.name}</h3>
                  <span className="artifact-level">
                    Niv. {level}/{artifact.maxLevel}
                  </span>
                </div>
              </div>

              <ProgressBar value={level} max={artifact.maxLevel} label={`Progression ${artifact.name}`} />

              <div className="artifact-effect">
                <strong>{locked ? 'Effet verrouillé' : artifact.effectLabel(level)}</strong>
                <span>{artifact.effect}</span>
              </div>

              <div className="artifact-forge-row">
                <div>
                  <span>Fragments</span>
                  <strong>
                    {fragments.toLocaleString('fr-FR')}
                    {maxed ? '' : `/${forgeCost.toLocaleString('fr-FR')}`}
                  </strong>
                </div>
                <motion.button
                  className="secondary-button artifact-forge-button"
                  type="button"
                  onClick={() => forgeArtifact(artifact.id)}
                  disabled={!canForge}
                  whileHover={canForge ? { scale: 1.03 } : undefined}
                  whileTap={canForge ? { scale: 0.96 } : undefined}
                >
                  {maxed ? 'Max' : 'Forger'}
                </motion.button>
              </div>

              <div className="artifact-next">
                <span>{maxed ? 'Niveau maximum atteint' : `Prochain : ${artifact.effectLabel(nextLevel)}`}</span>
              </div>

              <p className="artifact-obtain">{artifact.obtain}</p>
            </motion.article>
          )
        })}
      </div>
    </GameCard>
  )
}
